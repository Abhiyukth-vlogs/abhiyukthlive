# Abhiyukth Vlogs website
Existing public website with a read-only Kick live status/viewer count card. All original graphics and content preserved.
Deploy this repository to the existing Vercel project (Other framework / project root). The server function lives at /api/kick.
Set production environment variables in Vercel (never commit any values):
- KICK_CLIENT_ID (existing Kick_Id also works)
- KICK_CLIENT_SECRET (secret)
The current script reads only public Kick channel data via the official API. No OAuth user login, webhooks, tokens in client code, or fake follower counts.
