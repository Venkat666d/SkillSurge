# SkillSurge (MERN + AI + 3D + Games)

## Quick start (Docker)

```bash
docker-compose up --build
```

Seed minimal data:

```bash
docker compose exec backend npm run seed
```

- Frontend: http://localhost:3000
- Backend: http://localhost:4000

## Structure

- backend: Express API, MongoDB models, AI stubs
- frontend: Vite + React + Tailwind app
- infra/k8s: Kubernetes manifests (placeholders)

## Environment

Copy backend/.env.example to backend/.env and adjust.

## Scripts

- backend: `npm run dev`, `npm run seed`
- frontend: `npm run dev`

## Notes

This scaffold includes placeholders for AI, vector DB, compiler, analytics, and games. Replace stubs with real integrations as needed.



