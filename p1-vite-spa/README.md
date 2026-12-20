# Testprojekt 1 – Vite + React (ældre Lovable-eksport)

**Tester:**
- Statisk build med Nixpacks (`is_static`, `publish_directory=/dist`) og SPA-fallback (`is_spa`). Dybe stier som `/kunder/42/rediger` skal vise appen.
- `VITE_*` bages ind ved build. Driveren sætter `VITE_APPCLOUD_MARKER` med `is_buildtime=true`, som skal findes i bundlet, og `VITE_APPCLOUD_RUNTIME_ONLY` med `is_buildtime=false`, som **ikke** må findes der (VERIFY V2).
- Supabase-klienten oprettes med en **falsk** URL (`.invalid`) og en falsk anon-nøgle, der ikke er en JWT. En »ekstern backend« må ikke forhindre udgivelsen.
- Rollback: en ny markør bygges, og der rulles tilbage, indtil den gamle markør serveres igen (`rollback-test --bundle`).
- Sundhedstjek: `/health.json`.

Lokalt: `npm ci && npm run build`. `package-lock.json` er med, så Nixpacks bruger `npm ci`.
