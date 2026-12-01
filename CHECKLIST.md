# Culture checklist (Ritz-Carlton standard, adapted)

"Guest" = the fan, the curator, or the artist using the admin. Score each item: ✓ done · ~ partial · ✗ missing · n/a.

## The standard (score every item against these)
| # | Principle | Ask |
|---|-----------|-----|
| 1 | **Credo: genuine care and comfort** | Is the guest's comfort the priority, not our convenience or metrics? |
| 2 | **Warm greeting** | Does it welcome the guest, by name when known, in a human tone? |
| 3 | **Anticipate needs** | Empty/error/loading states, mobile, accessibility, clear next step, no dead ends? |
| 4 | **Fond farewell** | Does it thank the guest and say what happens next? |
| 5 | **Own the problem** | If it fails, is recovery obvious and does the guest never have to chase us? |
| 6 | **Privacy and security** | Consent, minimal data, no secrets in git, access controls? |
| 7 | **Cleanliness and safety** | Tidy code, no dead files, builds and is tested, safe defaults? |
| 8 | **Professional appearance, language, behavior** | Polished copy and UI, respectful, honest (no spam, no deception)? |
| 9 | **Innovate and improve** | Is there a recorded next improvement? |
| 10 | **Learn and grow** | Documented so the next session/person can continue? |

## Log
Columns map to the principles above (1–10).

| Item | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Open items |
|------|---|---|---|---|---|---|---|---|---|----|------------|
| Public site + player (`Home.jsx`) | ✓ | ~ | ~ | ✗ | ~ | ✓ | ✓ | ✓ | ✓ | ✓ | No newsletter/follow prompt; player errors silent; a11y untested |
| Fan gate (`Gate.jsx`) | ✓ | ✗ | ~ | ✗ | ✗ | ~ | ✓ | ✓ | ✓ | ✓ | Greet by name; thank-you screen after download; unlock is client-side (URL exposed); email failure/retry message; keyboard/screen-reader pass |
| Email capture + consent | ✓ | ✗ | ~ | ✗ | ✗ | ~ | ✓ | ✓ | ~ | ✓ | Confirmation message + unsubscribe flow; data stays in browser localStorage |
| Pitch CRM (`Admin.jsx`) | ✓ | n/a | ~ | n/a | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | Template drafts only; add personalization per curator; respect each curator's submission rules |
| Campaign tracker | ✓ | n/a | ~ | n/a | n/a | ✓ | ✓ | ✓ | ✓ | ✓ | Division by zero shows "—" but no guidance; add charts |
| Admin area | ✓ | n/a | ~ | n/a | ✗ | ✗ | ✓ | ✓ | ✓ | ✓ | **No login**; add auth + owner-only RLS before sharing publicly |
| Data layer (`store.js`, `schema.sql`) | ✓ | n/a | ✓ | n/a | ~ | ~ | ✓ | ✓ | ✓ | ✓ | Single-device storage; backup is manual; RLS policies unfinished |
| Repo hygiene (old OpusOne removed) | ✓ | n/a | n/a | n/a | n/a | ~ | ✓ | ✓ | ✓ | ✓ | **Old keys remain in git history: rotate them** |
| README / docs | ✓ | n/a | ✓ | n/a | n/a | ✓ | ✓ | ✓ | ✓ | ✓ | Add screenshots once a live URL exists |

## Next priorities (from the gaps above)
1. Server-side gating + auth (principles 5, 6).
2. Greeting and thank-you moments on gates and signup (2, 4).
3. Error/empty states and accessibility pass (3).
4. Rotate old keys (6).
