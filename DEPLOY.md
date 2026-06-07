# dscvr — Deploy checklist

## What ships

- 13 cinematic acts + 5 sub-pages (manifesto, for-creators, for-venues, press, privacy)
- Production build: ~30 KB homepage, ~141 B sub-pages, 102 KB shared JS
- `/api/waitlist` → emails `michael@dscvrapp.co` via Resend on every signup
- Brand cursor, brand fonts (Switzer + Fraunces + Chillax), brand US outline

## Environment variables (set in Vercel → Project → Settings → Environment Variables)

| Variable | Required | Notes |
|---|---|---|
| `RESEND_API_KEY` | **yes** | Get one at https://resend.com/api-keys (free tier: 100/day, 3000/mo) |
| `WAITLIST_FROM` | no | Defaults to `dscvr waitlist <noreply@dscvrapp.com>`. To send from this address you must verify `dscvrapp.com` in Resend → Domains. Until then, use the Resend-default `onboarding@resend.dev` or another verified domain. |

### Resend setup (first time)

1. Sign up at https://resend.com (free, GitHub OAuth)
2. Add a domain: Domains → Add → `dscvrapp.com`
3. Add the DNS records Resend gives you (SPF, DKIM) to your registrar
4. Wait for verification (~10 min)
5. Generate API key: API Keys → Create → "Sending access" scope
6. Copy the `re_...` key, paste into Vercel env vars as `RESEND_API_KEY`

If you don't want to verify a domain immediately, set `WAITLIST_FROM=onboarding@resend.dev` and emails will still flow — they just come from Resend's shared sender.

## Deploy steps

```bash
# 1. From the repo root
cd /Users/quinn/Projects/dscvrapp_final/web

# 2. Link the project (first time only — picks org + project name)
vercel link

# 3. Push env vars
vercel env add RESEND_API_KEY production  # paste the re_... key
# optional:
vercel env add WAITLIST_FROM production    # e.g. onboarding@resend.dev

# 4. Deploy to production
vercel --prod
```

After deploy:

- Hit `/api/waitlist` from the live URL with `{"email":"test@example.com"}` — should return `{ok: true, delivered: true}`
- Check michael@dscvrapp.co inbox — should see the notification email

## Smoke test (local, sanity)

```bash
npm run build && npm run start &
curl -s -X POST http://localhost:3000/api/waitlist \
  -H "Content-Type: application/json" \
  -d '{"email":"smoke@test.com"}'
# → {"ok":true,"delivered":false}    (no API key locally)
```

## What's NOT in this deploy

- No persistence beyond the email. If you want a DB of signups, add Upstash Redis or Vercel KV next and `lpush` to a list inside the route handler — see the `console.log("[waitlist]", ...)` line as the hook point.
- No double-opt-in flow. The submitted email is added immediately on form submit.
- No rate limiting. Public form, no IP throttle. Resend's per-day cap acts as a soft ceiling.
