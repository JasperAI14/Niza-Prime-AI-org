import { getConnection, updateConnection } from "./connections.server";

const GATEWAY = "https://connector-gateway.lovable.dev";
const CONNECTOR = "google_drive";
const SCOPES = [
  "https://www.googleapis.com/auth/userinfo.email",
  "https://www.googleapis.com/auth/drive.file",
];

export type DriveFolderKind = "Documents" | "Images" | "Videos";

type SaveInput = {
  fileName: string;
  mimeType: string;
  folderKind: DriveFolderKind;
  base64: string;
  saveKey: string;
};

function safeFileName(value: string) {
  return value.replace(/[\\/\u0000-\u001f]/g, "_").slice(0, 180) || "niza-file";
}

function joinBytes(parts: Uint8Array[]) {
  const length = parts.reduce((sum, part) => sum + part.byteLength, 0);
  const result = new Uint8Array(length);
  let offset = 0;
  for (const part of parts) {
    result.set(part, offset);
    offset += part.byteLength;
  }
  return result;
}

async function drive(connectionKey: string, path: string, init?: RequestInit) {
  const { callAsAppUser } = await import("@/integrations/lovable/appUserConnector");
  return callAsAppUser({
    gatewayBaseUrl: GATEWAY,
    connectionAPIKey: connectionKey,
    connectorId: CONNECTOR,
    path,
    init,
    requiredScopes: SCOPES,
  });
}

async function createOrFindFolder(connectionKey: string, name: string, parentId?: string | null) {
  const parentFilter = parentId ? ` and '${parentId}' in parents` : "";
  const query = encodeURIComponent(
    `name='${name.replace(/'/g, "\\'")}' and mimeType='application/vnd.google-apps.folder' and trashed=false${parentFilter}`,
  );
  const listed = await drive(
    connectionKey,
    `/drive/v3/files?q=${query}&fields=files(id)&pageSize=1`,
  );
  if (listed.ok) {
    const body = (await listed.json()) as { files?: Array<{ id: string }> };
    if (body.files?.[0]?.id) return body.files[0].id;
  }
  const created = await drive(connectionKey, "/drive/v3/files?fields=id", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      mimeType: "application/vnd.google-apps.folder",
      ...(parentId ? { parents: [parentId] } : {}),
    }),
  });
  if (!created.ok) throw new Error("Could not set up your Niza folders in Google Drive.");
  const result = (await created.json()) as { id?: string };
  if (!result.id) throw new Error("Google Drive did not return a folder.");
  return result.id;
}

async function readyFolder(connectionKey: string, userId: string, kind: DriveFolderKind) {
  const row = await getConnection(userId, CONNECTOR);
  if (!row || row.reconnect_required) return null;
  const root = row.folder_id ?? (await createOrFindFolder(connectionKey, "Niza Prime AI"));
  const existing =
    kind === "Documents"
      ? row.docs_folder_id
      : kind === "Images"
        ? row.images_folder_id
        : row.videos_folder_id;
  const child = existing ?? (await createOrFindFolder(connectionKey, kind, root));
  await updateConnection(userId, CONNECTOR, {
    folder_id: root,
    docs_folder_id: kind === "Documents" ? child : row.docs_folder_id,
    images_folder_id: kind === "Images" ? child : row.images_folder_id,
    videos_folder_id: kind === "Videos" ? child : row.videos_folder_id,
  });
  return child;
}

function parseBase64(raw: string) {
  const input = raw.includes(",") ? raw.slice(raw.indexOf(",") + 1) : raw;
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(input)) throw new Error("This file could not be prepared for Google Drive.");
  const binary = atob(input);
  if (binary.length > 40 * 1024 * 1024) throw new Error("Drive saves are limited to 40 MB per file right now.");
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function uploadMultipart(
  connectionKey: string,
  folderId: string,
  fileName: string,
  mimeType: string,
  bytes: Uint8Array,
) {
  const boundary = `niza_${crypto.randomUUID().replace(/-/g, "")}`;
  const encoder = new TextEncoder();
  const parts = [
    encoder.encode(`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n`),
    encoder.encode(JSON.stringify({ name: fileName, mimeType, parents: [folderId] })),
    encoder.encode(`\r\n--${boundary}\r\nContent-Type: ${mimeType}\r\n\r\n`),
    bytes,
    encoder.encode(`\r\n--${boundary}--`),
  ];
  let response: Response | null = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      response = await drive(connectionKey, "/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,webViewLink", {
        method: "POST",
        headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
        body: joinBytes(parts),
      });
      if (response.ok || (response.status !== 429 && response.status < 500)) break;
    } catch {
      if (attempt === 2) throw new Error("Google Drive could not be reached. Try saving again.");
    }
    await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
  }
  if (!response?.ok) {
    if (response?.status === 401) {
      const { appUserReconnectRequired } = await import("@/integrations/lovable/appUserConnector");
      if (await appUserReconnectRequired(response)) throw new Error("Reconnect Google Drive to save this file.");
    }
    throw new Error("Google Drive could not save this file. Try again.");
  }
  return (await response.json()) as { id: string; name?: string; webViewLink?: string };
}

export async function saveDriveFileForUser(userId: string, input: SaveInput) {
  const db = (await import("@/integrations/supabase/client.server")).supabaseAdmin;
  const fileName = safeFileName(input.fileName);
  const bytes = parseBase64(input.base64);
  const { data: previous } = await db
    .from("drive_saved_files")
    .select("drive_file_id,status")
    .eq("user_id", userId)
    .eq("save_key", input.saveKey)
    .maybeSingle();
  if (previous?.status === "saved" && previous.drive_file_id) {
    return { status: "saved" as const, fileId: previous.drive_file_id, alreadySaved: true };
  }
  const { data: connection } = await db
    .from("app_user_connections")
    .select("connection_key_ciphertext,reconnect_required")
    .eq("user_id", userId)
    .eq("connector_id", CONNECTOR)
    .maybeSingle();
  if (!connection || connection.reconnect_required) return { status: "not_connected" as const };
  const { decryptConnectionKey } = await import("./connections.server");
  const connectionKey = decryptConnectionKey(connection.connection_key_ciphertext);
  const pending = await db.from("drive_saved_files").upsert(
    {
      user_id: userId,
      save_key: input.saveKey,
      folder_kind: input.folderKind,
      file_name: fileName,
      mime_type: input.mimeType,
      status: "saving",
      error_message: null,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,save_key" },
  );
  if (pending.error) throw new Error("Could not track this Google Drive save.");
  try {
    const folderId = await readyFolder(connectionKey, userId, input.folderKind);
    if (!folderId) return { status: "not_connected" as const };
    const uploaded = await uploadMultipart(connectionKey, folderId, fileName, input.mimeType, bytes);
    const { error } = await db
      .from("drive_saved_files")
      .update({ drive_file_id: uploaded.id, status: "saved", error_message: null, updated_at: new Date().toISOString() })
      .eq("user_id", userId)
      .eq("save_key", input.saveKey);
    if (error) throw new Error("The file saved, but its status could not be updated.");
    return { status: "saved" as const, fileId: uploaded.id, webViewLink: uploaded.webViewLink ?? null };
  } catch (error) {
    const reason = error instanceof Error ? error.message : "Google Drive could not save this file.";
    await db
      .from("drive_saved_files")
      .update({ status: "failed", error_message: reason, updated_at: new Date().toISOString() })
      .eq("user_id", userId)
      .eq("save_key", input.saveKey);
    throw error;
  }
}