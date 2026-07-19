# Manual Steps — Backend v0.3.0

## 1. Upload the project to the empty GitHub repository

Extract this ZIP. Open a terminal inside the extracted folder and run:

```bash
git init
git branch -M main
git add .
git commit -m "Initial SIT Scan Game backend v0.3.0"
git remote add origin https://github.com/YOUR-USERNAME/sit-scan-game-backend.git
git push -u origin main
```

Replace the repository URL with the exact empty repository connected to Render.

## 2. Create the Neon project

Create a Neon PostgreSQL project named `SIT Scan Game`. Copy its pooled connection string.

## 3. Add Render environment variables

In Render → sit-scan-game-backend → Environment, add:

- `NODE_ENV` = `production`
- `DATABASE_URL` = your Neon pooled PostgreSQL connection string
- `DATABASE_SSL` = `true`
- `ADMIN_KEY` = a random secret of at least 64 characters

Firebase Admin can be added after the first deployment:

- `FIREBASE_SERVICE_ACCOUNT_JSON` = the full Firebase service-account JSON on one line

Do not use the Android `google-services.json` here. Firebase Admin requires a service account from Firebase Console → Project settings → Service accounts.

## 4. Confirm Render settings

- Service type: Web Service
- Build command: `npm install`
- Start command: `npm start`
- Health check path: `/health`
- Publish directory: blank

## 5. Run the database migration

After adding `DATABASE_URL`, use Render Shell and run:

```bash
npm run migrate
```

If Render Shell is unavailable on your plan, run the same command locally with `DATABASE_URL` set in `.env`.

## 6. Verify deployment

Open:

- `https://sit-scan-game-backend.onrender.com/`
- `https://sit-scan-game-backend.onrender.com/health`
- `https://sit-scan-game-backend.onrender.com/api/config`

The root endpoint should report version `0.3.0`.
