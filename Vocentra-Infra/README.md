# Vocentra-Infra

## Dev setup

```bash
cp Vocentra-Infra/.env.example Vocentra-Backend/.env
cp Vocentra-Infra/.env.example Vocentra-Frontend/.env.local
docker compose -f Vocentra-Infra/docker-compose.yml up -d
pnpm install
pnpm --filter vocentra-backend exec prisma migrate dev
pnpm dev:backend   # http://localhost:3001
pnpm dev:frontend  # http://localhost:3000
```

## Deploy (free-tier friendly)

- Frontend: Vercel.
- Backend + Postgres: Railway (Render's free Postgres expires after 90 days).
- Audio storage in production: set `STORAGE_DRIVER=s3` pointing at Cloudflare R2 — Railway/Render disks are not durable on hobby tiers.
