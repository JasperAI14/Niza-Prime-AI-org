export const LIMITS = {
  free: { text: 40, image: 10 },
  premium: { text: 200, image: 40 },
} as const;

export const TEXT_RESET_MS = 2 * 60 * 60 * 1000; // 2h fallback
export const IMAGE_RESET_MS = 5 * 60 * 60 * 1000; // 5h
export const VIDEO_EDIT_LIMIT = 10;
export const VIDEO_RESET_MS = 24 * 60 * 60 * 1000; // rolling 24h

export type Plan = "free" | "premium";

export type EntitlementProfile = {
  plan: string;
  premium_tier?: string | null;
  plan_status?: string | null;
  plan_expires_at?: string | null;
};

export function planLimits(plan: Plan) {
  return LIMITS[plan];
}

function isActivePremium(profile: EntitlementProfile, nowMs = Date.now()): boolean {
  if (profile.plan !== "premium") return false;
  if (profile.plan_status && profile.plan_status !== "active" && profile.plan_status !== "inactive") {
    return false;
  }
  if (profile.plan_expires_at) {
    const exp = new Date(profile.plan_expires_at).getTime();
    if (Number.isFinite(exp) && exp <= nowMs) return false;
  }
  return true;
}

export function hasVideoEntitlement(profile: EntitlementProfile, isAdmin: boolean, nowMs = Date.now()): boolean {
  if (isAdmin) return true;
  if (!isActivePremium(profile, nowMs)) return false;
  return !profile.premium_tier || profile.premium_tier === "total" || profile.premium_tier === "video";
}

export function hasImageEntitlement(profile: EntitlementProfile, isAdmin: boolean, nowMs = Date.now()): boolean {
  if (isAdmin) return true;
  if (!isActivePremium(profile, nowMs)) return false;
  return !profile.premium_tier || profile.premium_tier === "total" || profile.premium_tier === "images";
}
