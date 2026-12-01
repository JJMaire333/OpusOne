# Artist Platform

Your own site for your music: public artist page + player, Hypeddit-style fan gates,
a Groover-style pitch CRM, and a campaign tracker (cost per listener, save rate).

```
npm install
npm run dev      # http://localhost:5173  (admin at /#/admin)
```

## What works now
- **Site** (`/`): artist page, track list, audio player (paste direct mp3/wav URLs).
- **Gates** (`/#/g/<slug>`): email capture with consent + link steps → download unlock.
- **Pitches**: curator list, pitch drafts from a template, status tracker, 7-day follow-up flag, accept rate.
- **Campaigns**: log spend / listeners / streams / saves; shows cost per listener, per stream, save rate.
- **Fans**: email list with CSV export. **Settings**: profile + JSON backup/import.

Data lives in browser localStorage (single device). Use Settings → Export backup regularly.

## Before real traffic (not done yet)
1. **Server-side gating.** The demo unlocks in the browser, so anyone can read the download URL.
   Move to Supabase: private storage bucket + an edge function that checks `fans`/step completion
   and returns a short-lived signed URL. Schema is in `supabase/schema.sql`.
2. **Auth on /admin.** Currently open; add Supabase Auth and owner-only RLS policies.
3. **Verified steps.** Spotify follow / YouTube subscribe need OAuth. Instagram/TikTok can only be click-through.
4. **Email sending** (Mailchimp/Resend/etc.) and an unsubscribe link.
5. **Streaming growth** comes from real listeners: run small ads → track in Campaigns → scale winners.
   No bots, no bought playlist placements (they get removed and can get the account flagged).
