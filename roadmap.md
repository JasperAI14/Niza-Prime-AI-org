# Niza Prime AI — Remaining Work

Preserve working behavior and repair the existing implementation; do not rebuild unrelated features. Work in this approved order.

## Critical priorities
- [ ] 1. Puter Drive and Dropbox: make Puter the primary per-user file store under `~/Niza Prime AI/Images/`, `Videos/`, `Documents/`, and `Uploads/`; offer Dropbox as optional overflow on `/profile/drive`; add the post-sign-up Puter connection step; remove Google Drive OAuth, saves, and references; remove the artificial media delay; provide save status and retry without a backend-storage fallback.
- [ ] 2. Chat router: keep it a pure tool dispatcher; chat models answer user questions. Route web, image, YouTube/video, trend, and public-link research to the appropriate existing tools; support code execution, document creation, and a download-button tool only for real generated files. Keep Canvas/FFmpeg out of user image edits, allow them only for internal vision preparation, use content-based filenames, and never restore music generation or add AI video generation.
- [ ] 3. Daily limits and sidebar: unlimited ordinary text chat; 8 image generations per rolling day for free and 15 for Premium; 12 video edits per rolling 24 hours for free and 23 for Premium. Enforce server-side and show accurate usage and reset information on mobile and desktop.
- [ ] 4. Video editing: preserve the browser editor, add a clear natural-language edit plan and confirmation, improve supported transitions/audio/TTS where the existing browser/APK contract permits, and use only documented APK v1.0.1 bridge methods with a reliable web fallback.
- [ ] 5. Code and chat experience: preserve exclusive Code/Preview tabs; complete message send/scroll behavior, math rendering, durable multi-attachment display, pinning, and mobile long-press actions.
- [ ] 6. SEO and creator credit: unique metadata for every content page; live robots.txt/sitemap; creator credit for Paschal Onah Soromtochukwu (Jasper AI) as a young Nigerian developer, with no age mention.
- [ ] 7. Search presentation: real web-image gallery with source/domain labels and lightbox; horizontal, snap-scrolling YouTube results.

## Remaining integrations and account features
- [ ] 8. Email workflows using Resend: welcome, referral reward, bonus credits, support reply, inactivity, and admin feature broadcast; deduplicate each event, record delivery in admin, and provide unsubscribe/profile controls for inactivity and broadcasts. Sender: `nizasupport.ng@gmail.com`.
- [ ] 9. Offline APK support: cached chat viewing; optional text model for devices with at least 4 GB RAM and optional image model for devices with at least 8 GB RAM; keep normal limits enforced offline.
- [ ] 10. Authenticated Google Maps place/photo/directions cards.
- [ ] 11. Onboarding, referral attribution/rewards, admin promo tools and analytics, support-request view, and related profile/account controls.
- [ ] 12. Firecrawl link-reader cost protection: keep public URLs available and enforce the approved persistent limit of 8 link reads per account per hour.

## Guardrails
- Do not rewrite features that are already working.
- Do not expose Nova Studio provider keys in generated-app user experiences.
- Do not show downloads after ordinary replies; only actual produced files receive downloads, with descriptive names.
- Do not add music generation or AI video generation.