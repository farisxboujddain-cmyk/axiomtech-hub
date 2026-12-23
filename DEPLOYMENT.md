# AXIOMTECH — Self-Hosting & Deployment Guide

AXIOMTECH is a standard Next.js 15 application with zero platform dependencies.
It runs on any Linux server with Node.js, using SQLite for persistent storage.
No Vercel account, integration, or paid service is required.

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router, React 19) |
| Styling | Tailwind CSS 3.4 |
| Database | SQLite via `better-sqlite3` (WAL mode) |
| Auth | scrypt + HMAC-signed httpOnly cookies |
| Validation | Zod 4 |
| Node.js | 18+ (tested on 22) |

## Quick Start (bare metal)

```bash
# 1. Clone or copy the project
git clone https://github.com/farisxboujddain-cmyk/axiomtech-hub.git
cd axiomtech-hub
git checkout feature/axiomtech-public-website

# 2. Install dependencies
npm ci --omit=dev

# 3. Configure environment
cp .env.example .env
# Edit .env: set AXIOMTECH_SECRET and NEXT_PUBLIC_SITE_URL

# 4. Seed the database (idempotent)
npm run db:seed

# 5. Build for production
npm run build

# 6. Start the server
npm start          # http://localhost:3000
```

## Environment Variables (`.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `AXIOMTECH_SECRET` | Recommended | HMAC signing secret for sessions. Auto-generated into `data/.secret` if unset. |
| `AXIOMTECH_DATA_DIR` | Optional | Directory for SQLite DB + secrets. Defaults to `./data`. |
| `NEXT_PUBLIC_SITE_URL` | Optional | Set to `https://your-domain.com` to mark session cookies as `Secure`. |

Never commit `.env` or `data/.secret`. Both are gitignored.

## SQLite Persistence

- Database file: `data/axiomtech.db` (relative to `cwd`, or `AXIOMTECH_DATA_DIR`)
- WAL mode is enabled (`journal_mode = WAL`) for concurrent read performance
- Data persists across restarts as long as the `data/` directory is preserved
- Seed data is idempotent: `npm run db:seed` can be re-run safely

## Docker Deployment

```bash
# 1. Configure environment
cp .env.example .env
# Edit .env with your values

# 2. Build and run
docker compose up -d --build

# 3. Access
# http://localhost:3000
```

Persistent data is stored in the `axiomtech-data` Docker volume mounted at `/data`.

## Nginx Reverse Proxy + HTTPS (Certbot/Let's Encrypt)

See `nginx/axiomtech.conf` for a complete reverse-proxy configuration.

Steps:

1. Copy `nginx/axiomtech.conf` to `/etc/nginx/sites-available/axiomtech`
2. Enable it: `ln -s /etc/nginx/sites-available/axiomtech /etc/nginx/sites-enabled/`
3. Replace `your-domain.com` with your actual domain
4. Obtain certificates: `sudo certbot --nginx -d your-domain.com`
5. Test and reload: `sudo nginx -t && sudo systemctl reload nginx`

The Next.js app runs on `127.0.0.1:3000`; Nginx proxies to it with SSL termination.

## Production Commands

```bash
npm run build     # Production build (creates .next/)
npm start         # Start production server on port 3000
npm run typecheck # TypeScript strict check
npm test          # Run Vitest unit tests
npm run db:seed   # Idempotent database seed
```

## Platform Independence

- No `vercel.json`
- No Vercel SDKs or packages
- No Vercel environment variables
- No Vercel Blob, KV, Cron, or Analytics
- Build output is standard Next.js (`.next/`)
- Runs via `next start` on any Node.js host

## Source Code Repository

GitHub is used **only** as the source-code repository. The application does not
require Vercel GitHub integration to build or run.

## Security Notes

- Session cookies are HMAC-signed and `httpOnly`
- `secure` flag is set automatically when `NEXT_PUBLIC_SITE_URL` starts with `https://`
- Secrets live in `data/.secret` (mode 0600) or the `AXIOMTECH_SECRET` env var
- The contact form stores submissions in SQLite; no external email API is required
