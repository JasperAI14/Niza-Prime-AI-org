import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  hasImageEntitlement,
  hasVideoEntitlement,
  VIDEO_EDIT_LIMIT,
  VIDEO_RESET_MS,
} from "./limits";
import { resolveTrustedCallbackUrl } from "./paystack.functions";
import { validatePublicWebUrl } from "./search.server";

describe("Video and image entitlements", () => {
  it("allows 10 video edits per rolling 24 hours", () => {
    assert.equal(VIDEO_EDIT_LIMIT, 10);
    assert.equal(VIDEO_RESET_MS, 24 * 60 * 60 * 1000);
  });

  it("denies video editing for free and non-video tiers, allows video/total/admin", () => {
    const future = new Date(Date.now() + 86_400_000).toISOString();
    const past = new Date(Date.now() - 86_400_000).toISOString();
    assert.equal(hasVideoEntitlement({ plan: "free" }, false), false);
    assert.equal(hasVideoEntitlement({ plan: "premium", premium_tier: "chat", plan_expires_at: future }, false), false);
    assert.equal(hasVideoEntitlement({ plan: "premium", premium_tier: "images", plan_expires_at: future }, false), false);
    assert.equal(hasVideoEntitlement({ plan: "premium", premium_tier: "video", plan_expires_at: past }, false), false);
    assert.equal(hasVideoEntitlement({ plan: "premium", premium_tier: "video", plan_expires_at: future }, false), true);
    assert.equal(hasVideoEntitlement({ plan: "premium", premium_tier: "total", plan_expires_at: future }, false), true);
    assert.equal(hasVideoEntitlement({ plan: "free" }, true), true);
  });

  it("allows image generation only on images/total premium or admin", () => {
    const future = new Date(Date.now() + 86_400_000).toISOString();
    assert.equal(hasImageEntitlement({ plan: "free" }, false), false);
    assert.equal(hasImageEntitlement({ plan: "premium", premium_tier: "video", plan_expires_at: future }, false), false);
    assert.equal(hasImageEntitlement({ plan: "premium", premium_tier: "images", plan_expires_at: future }, false), true);
    assert.equal(hasImageEntitlement({ plan: "premium", premium_tier: "total", plan_expires_at: future }, false), true);
    assert.equal(hasImageEntitlement({ plan: "free" }, true), true);
  });

  it("denies image generation after an image plan expires", () => {
    const past = new Date(Date.now() - 86_400_000).toISOString();
    assert.equal(
      hasImageEntitlement({ plan: "premium", premium_tier: "images", plan_expires_at: past }, false),
      false,
    );
  });
});

describe("Paystack callback URL trust", () => {
  it("accepts only trusted app origins and allowed paths", () => {
    assert.equal(
      resolveTrustedCallbackUrl("https://niza-ai-app.lovable.app/upgrade/callback"),
      "https://niza-ai-app.lovable.app/upgrade/callback",
    );
    assert.equal(resolveTrustedCallbackUrl("https://evil.example/upgrade/callback"), null);
    assert.equal(resolveTrustedCallbackUrl("https://niza-ai-app.lovable.app/evil"), null);
    assert.equal(resolveTrustedCallbackUrl("https://user:pass@niza-ai-app.lovable.app/upgrade/callback"), null);
  });
});

describe("Public web URL validation for chat research", () => {
  it("allows standard public https URLs and blocks private/internal/IP targets", () => {
    assert.equal(validatePublicWebUrl("https://example.com/article?id=1").ok, true);
    assert.equal(validatePublicWebUrl("http://127.0.0.1/admin").ok, false);
    assert.equal(validatePublicWebUrl("http://169.254.169.254/latest/meta-data").ok, false);
    assert.equal(validatePublicWebUrl("http://localhost:8080/api").ok, false);
    assert.equal(validatePublicWebUrl("https://internal.service.local/secret").ok, false);
    assert.equal(validatePublicWebUrl("https://example.com:8443/path").ok, false);
    assert.equal(validatePublicWebUrl("https://user:pass@example.com/").ok, false);
  });
});