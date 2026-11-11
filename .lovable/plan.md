# Niza Prime AI — repair and feature plan

## Scope
Complete the requested Drive, routing, code-preview, chat, native-bridge, video-editing, Maps, and SEO work while preserving existing app behavior. Use the user's requested Gemini model for routing only; conversation generation stays Groq first, Gemini second. Keep AI video generation out of scope.

## Work
1. Repair Drive mobile OAuth with a full-page redirect and callback handoff; verify state survives return. Wire authenticated server-side Drive saves for image, document, and edited-video artifacts into each user's Documents, Images, and Videos folders, with retry/idempotency and visible saved/failed status.
2. Update site metadata and creator attribution: add the Search Console tag, replace generic author/site metadata, add Organization/Person structured data and founder/creator credit to the public homepage and About page. Inspect and install valid public sitemap/robots files using the documented TanStack approach and public site URL.
3. Replace regex-gated routing with a request-scoped Gemini 2.5 Flash classifier using the complete routing knowledge base. Keep the requested Gateway → Gemini photo-key → deterministic fallback order for routing. Ensure live web/image search is distinct from original image generation. Restrict conversational generation to Groq then Gemini.
4. Change CodeBlock to mutually exclusive Code/Preview tabs and simplify fullscreen controls. Add KaTeX Markdown math rendering and safe rendering of literal HTML-like message text.
5. Persist all user attachments durably, return them on thread load, and display multiple images/files. Add per-message pin/unpin controls, a pinned-message view, and connect the existing long-press callback to the chat UI.
6. Implement the documented v1.0.1 Android bridge contract, origin checks, callback/event registration, inbound-share destination picker, and native FFmpeg with the existing browser WASM fallback.
7. Add a server-authoritative 10-edits-per-24-hours claim/check and sidebar remaining count. Implement natural-language video edit planning with confirmable, plain-language options before rendering; retain editing-only functionality, using native FFmpeg when available and browser FFmpeg otherwise.
8. Add authenticated, bounded Google Maps place search/details/photos and directions using the already linked Maps connection; render interactive place and route cards with attributions. Do not live-test Maps in this sandbox.

## Technical constraints
- Use the project's TanStack Start server-function boundaries for private credentials and user-scoped operations. Never expose Drive keys, Maps keys, or provider keys to the browser.
- Keep persisted attachments user-scoped and durable; do not use Drive autosave as an alternative to the app's existing chat history.
- Respect the existing applied quota schema/migration; do not hand-edit migration history or generated database types.
- Preserve published routing/auth and app styles outside the requested scope. Keep the existing search tools, media generation, transcription, and browser video fallback working.

## Verification
Run the existing TypeScript/build checks and inspect the latest preview diagnostics. Add/run focused tests for the 10-edit quota and router/search priority if the project has an established test harness. Verify key UI flows in the preview where authentication permits. Validate public sitemap/robots and metadata locally. Report that live Google Maps API behavior is not verified in this sandbox, and identify any sign-in/connector limitation that prevents authenticated end-to-end checks.
