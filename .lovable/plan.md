# Niza Prime AI — Remaining Feature Completion

## Goal
Complete the outstanding items in the current Nov 6 roadmap batch without replacing working systems, while keeping user-owned files and connector credentials isolated per account.

## Work sequence
1. Fix narrow-screen containment and complete durable multi-attachment chat persistence/display.
2. Audit Puter session capabilities; implement persistence and explicit disconnect only through a supported secure session mechanism. Wire the specified role-based long-press menus.
3. Finish Google Drive OAuth setup in the app, create Documents/Images/Videos folders, and add Drive-only saves with visible retry/status handling.
4. Complete the editing planner/options and native FFmpeg dispatch; implement the Android bridge contract while preserving browser fallback.
5. Add onboarding/referral attribution, protected promo administration/redemption, and acquisition/usage analytics with database changes and tests where required.
6. Complete plans/limit messaging and SEO, public files, structured metadata, and creator credit.
7. Validate representative app flows, responsive widths, security boundaries, and current build diagnostics; update the roadmap with verified results and external blockers.

## Technical details
- Use existing TanStack Start server functions and authenticated Cloud patterns; keep secrets and provider calls server-side.
- Persist attachment references with ownership and ordering; do not use Drive as a reason to fall back to backend file storage.
- Use the Google Drive App User Connector (`drive.file`) per signed-in user. Its client is now linked; the Google OAuth owner must authorize the Lovable gateway callback URI before end-user consent can work.
- Add any new public tables only through the Lovable database migration workflow, with explicit grants, RLS, and tests for concrete entitlement/permission rules.
- Do not invent an Android APK contract beyond the requested v1.0.1 methods/events; mark any unavailable APK-specific contract details as an external blocker.

## Completion criteria
- Each roadmap item is either implemented and verified or explicitly left open with the exact external dependency; no unsupported secure behavior or unverified live integration is claimed complete.
