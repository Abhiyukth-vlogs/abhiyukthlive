# Abhiyukth Vlogs website
Existing public website with a read-only Kick live status/viewer count card. All original graphics and content preserved.
Deploy this repository to the existing Vercel project (Other framework / project root). The server function lives at /api/kick.
Set production environment variables in Vercel (never commit any values):
- KICK_CLIENT_ID (existing Kick_Id also works)
- KICK_CLIENT_SECRET (secret)
The current script reads only public Kick channel data via the official API. No OAuth user login, webhooks, tokens in client code, or fake follower counts.

## Printed QR destination
The exact QR URL is https://abhiyukth.vercel.app/ and now points to the social-link hub at index.html. The previously deployed full homepage is site.html, accessible at /site via vercel.json. Never remove or transfer the existing domain. The separate abhiyukth-vlogs-linkhub.vercel.app project is intentionally untouched.

Spotify entries are links only; no music audio is hosted. Threads and TikTok links are intentionally pending until the creator supplies verified profile URLs. The Kashmir card awaits a real image from the creator's footage.
