# Free & Safe Deployment Guide (TiDB Cloud / Aiven + Supabase Storage + Render + Vercel)

## 1. Free MySQL Database (TiDB Cloud Starter or Aiven)
1. Create a free cluster on **TiDB Cloud (Starter)** or **Aiven for MySQL**.
2. Save the connection details (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`).
   - Note: TiDB Cloud uses port `4000` with TLS (`DB_SSL=true`).
   - If using Aiven and it requires its CA certificate, copy the PEM text into `DB_SSL_CA` (with newlines escaped as `\n`).
3. Run `backend/schema.sql` against your cloud database (via TiDB Cloud SQL Editor, MySQL Workbench, or `mysql` CLI).
   - If migrating existing local data, import your `mysqldump` instead.

## 2. Free Persistent Archive Storage (Supabase Storage)
1. Create a free project on **Supabase**.
2. In **Storage → Buckets**, create a **private** bucket named `archive-pdfs` (keep **Public bucket** unchecked so student PDFs stay protected behind backend auth).
3. Copy your **Project URL** (`SUPABASE_URL`) and **Service Role key** (`SUPABASE_SERVICE_ROLE_KEY` from **Project Settings → API**).
   - Keep `SUPABASE_SERVICE_ROLE_KEY` strictly on the backend (Render env vars), never in the frontend.
4. To migrate the existing local PDFs in `backend/uploads/archive/`, temporarily put `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` into `backend/.env` and run:
   ```bash
   node scripts/migrateArchiveToSupabase.js
   ```
   (from `backend/`).

## 3. Backend on Render (Free Web Service)
1. Push your code to GitHub (verify `.env` and `node_modules/` are NOT tracked).
2. In Render: **New → Blueprint** (uses `render.yaml`) or **New → Web Service** with:
   - **Root Directory:** `backend`
   - **Build Command:** `npm ci`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. Set these Environment Variables on Render:
   - `NODE_ENV=production`
   - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
   - `DB_SSL=true`
   - `DB_SSL_REJECT_UNAUTHORIZED=true`
   - `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET=archive-pdfs`
   - `JWT_SECRET` (strong 64-byte hex string)
   - `JWT_EXPIRES_IN=7d`
   - `FRONTEND_URL=https://YOUR-VERCEL-APP.vercel.app` (update once Vercel gives your URL)
4. Verify `https://YOUR-RENDER-SERVICE.onrender.com/api/health/db` returns `{"success":true,...}`.
5. Create the initial admin account using `backend/scripts/createAdmin.js` against the cloud DB (from your local terminal with cloud DB credentials in `.env`).

## 4. Frontend on Vercel (Free Hobby Tier)
1. Update `apti-club-frontend/vercel.json`: replace `https://YOUR-RENDER-SERVICE.onrender.com` with your actual Render backend URL in both `/api/(.*)` and `/archive-files/(.*)` rewrites.
2. In Vercel: **Add New Project** → import your GitHub repo with:
   - **Root Directory:** `apti-club-frontend`
   - **Framework Preset:** `Vite`
   - **Environment Variable:** `VITE_API_URL=/api`
3. Deploy, copy your `https://....vercel.app` URL, and set `FRONTEND_URL` on Render to that exact URL.
