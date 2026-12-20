# Testprojekter (analyse 11.3: nr. 1, 3 og 5)

Små, men realistiske projekter, som Coolify bygger fra git i del A. Til testen kopieres **indholdet af denne mappe** til roden af et testrepository. `base_directory` i scenariefilerne (`/p1-vite-spa` osv.) passer kun til den placering.

| Mappe | Projekt | Tester |
|---|---|---|
| `p1-vite-spa/` | 1: ældre Lovable-eksport (Vite 5 + React 18 + Supabase-klient) | Statisk SPA, `VITE_*` bagt ind ved build (`is_buildtime`), SPA-fallback, falsk anon-nøgle, rollback |
| `p3-next-prisma/` | 3: Next.js 16 App Router + PostgreSQL via Prisma 6 | Spids-RAM ved `next build` på 4 GB, database, migration ved start, `DATABASE_URL` kun ved runtime, backup, diskvækst |
| `p5-fastapi/` | 5: FastAPI med `requirements.txt` | Python-buildpack, startkommando, runtime-variabel, evt. privat repository med deploy-nøgle |

Hvert projekt har en `appcloud-scenario.json`, som driveren læser (`python3 -m appcloud_driver scenario …`).

Der er ingen rigtige hemmeligheder. De falske værdier peger på `.invalid`-domæner og har ikke formatet af rigtige nøgler (ingen JWT og ingen `sk_`/`pk_`-præfikser).

Repositoriet bruges kun til test af AppCloud-prototypen. Rollback-testen kræver to commits; dette er det andet.
