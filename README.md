# Railway Control Panel

A Vercel-deployable Next.js starter for managing Railway-linked projects, services, and deployment actions.

## Included

- Next.js App Router + TypeScript + Tailwind
- Prisma models for users, Railway accounts, projects, deployment logs, and audit logs
- Email/password authentication with JWT cookie sessions
- Encrypted Railway token storage using AES-256-GCM
- Railway project sync into a local dashboard snapshot
- Project creation UI for Python bots, Docker apps, Node.js apps, workers, and web apps
- Service action endpoints for deploy, redeploy, restart, and stop
- Dark SaaS landing page and dashboard UI

## What this starter is best for

- Telegram bot hosting control panel
- Internal deployment dashboard MVP
- SaaS starter for Railway-linked services
- Personal hosting panel hosted on Vercel

## Setup locally

```bash
npm install
cp .env.example .env
npx prisma migrate dev --name init
npm run dev
```

Open http://localhost:3000

## Vercel deployment

1. Push this folder to GitHub.
2. Import the repo into Vercel.
3. Add environment variables from `.env.example`.
4. Use a hosted PostgreSQL database.
5. Run Prisma migrations:

```bash
npx prisma migrate deploy
```

## Railway token flow

1. Create a Railway account token or workspace token.
2. Register in this app.
3. Paste the token in the dashboard.
4. Click **Sync projects**.
5. Create local project entries linked to synced Railway project/service/environment IDs.
6. Trigger deploy actions from the project detail page.

## Notes

- The dashboard stores Railway snapshot data in your database to keep pages fast.
- Some Railway GraphQL mutation field names may need small adjustments if Railway changes its schema.
- ZIP upload, GitHub webhook auto-deploy, billing, and full live log streaming are not implemented yet; this is a strong MVP starter.

## Suggested next upgrades

- GitHub OAuth + Railway OAuth
- ZIP upload to object storage
- WebSocket or SSE log streaming
- Usage billing and project limits
- Team workspaces and invitations
- Custom domain management UI
- Full env var sync and editing against Railway

## Template ideas

See `public/templates` for starter notes you can expand into downloadable templates.
