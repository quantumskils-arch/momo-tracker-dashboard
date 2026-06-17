# MoMo Tracker — dashboard

Companion web dashboard for the MoMo Tracker feature on the OpportunityRadar
WhatsApp bot. Users forward MTN/Airtel Mobile Money SMS confirmations to the
bot; the bot parses and stores them; this app renders the private,
token-based dashboard at `/d/[token]`.

This repo is frontend-only. It has no database and no bot logic — both of
those live in the existing `opportunityradar` repo on Oracle, which is where
`/api/momo-summary/:token` gets added.

## Local development

```
npm install
cp .env.example .env.local   # then edit if your API base differs
npm run dev
```

Visit `/d/demo` to see the dashboard with fixed sample data — this works
even before the Oracle API endpoint exists, so the product can be reviewed
and shared early.

Visit `/d/<real-token>` once a real user has a token (issued by the bot on
their first forwarded SMS) and `NEXT_PUBLIC_API_BASE` points at the live API.

## Deploying

Push to GitHub, then import the repo into Vercel (same flow as Job Vault and
MenoMind). Set the two environment variables from `.env.example` in the
Vercel project settings.

## What's built (v1)

- Summary card: period total spent, received, net
- Category breakdown, ranked
- Weekly in/out trend
- Budget gauges (color-coded by how close to the limit)
- Recent transactions list
- Honest empty/error/demo states — a failed real fetch never falls back to
  fake numbers under a real user's token; only the literal `demo` token shows
  sample data.

## Planned next (fast-follow, no rebuild needed — same page, new components)

- 0–100 financial health score
- Recurring-payment / subscription detection
- PDF / CSV export
