<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Feature architecture
- Keep Puter Drive and optional Dropbox storage isolated per user, with durable provider credentials handled only in authenticated server helpers; this prevents one account's files or credentials from reaching another user's browser.
- Keep Android bridge integration behind a browser-safe typed adapter and implement only APK methods/events documented by the v1.0.1 contract so web fallback remains reliable.
- Keep Google Maps place and directions requests in authenticated server functions, using bounded inputs and connector credentials; return only display-ready location data to chat cards.
