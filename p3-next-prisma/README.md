# Testprojekt 3 – Next.js App Router + PostgreSQL (Prisma)

**Tester:**
- Spids-RAM ved `next build` på en 4 GB-VM med `NODE_OPTIONS=--max-old-space-size=1536` (kun ved build) og swap (VERIFY V10).
- PostgreSQL oprettet via API'et. `DATABASE_URL` sættes **kun ved runtime** (`is_buildtime=false`), og `prisma migrate deploy` kører ved start (`npm run start`).
- En DB-baseret side: `/` skriver et besøg og viser antallet. `/api/health` svarer kun 200, når databasen svarer, og viser build-markøren (`NEXT_PUBLIC_APPCLOUD_MARKER`, bagt ind ved build).
- Lokal backup af databasen og diskvækst efter 10 udgivelser.

`typescript` og `@types/*` står under `dependencies`, så buildet ikke afhænger af, om buildpacken installerer devDependencies. Prisma 6 bruges bevidst, fordi den klassiske `url = env("DATABASE_URL")` er det, de fleste AI-genererede projekter har.

Lokalt (uden database): `npm ci && npm run build && npm run typecheck`.
