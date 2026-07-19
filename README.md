# SIT Scan Game Backend v0.3.0

Production-oriented Node.js backend foundation for the Android package `com.esjtech.sitscangame`.

## Included

- Render-compatible Express server
- Neon PostgreSQL connection pool
- Idempotent SQL migration system
- Firebase Admin token verification
- Firebase user synchronization into PostgreSQL
- Remote app configuration endpoint
- Health endpoint suitable for Render health checks
- Central JSON error handling
- Helmet and CORS security middleware

## API

- `GET /`
- `GET /health`
- `GET /api/config`
- `POST /api/auth/sync` — Firebase bearer token required
- `GET /api/auth/me` — Firebase bearer token required

## Local development

```bash
cp .env.example .env
npm install
npm run migrate
npm start
```

## Render

Build command: `npm install`

Start command: `npm start`

Health check: `/health`

Do not configure a publish directory. This is a Web Service, not a Static Site.
