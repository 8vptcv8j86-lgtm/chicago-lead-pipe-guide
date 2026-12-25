# Chicago Lead Pipe Guide

Independent homeowner guide to lead water service line replacement in Chicago and Aurora, Illinois. This is not a city website.

## Local development

```bash
npm install
env -u DATABASE_URL npm run dev
```

Quote requests are stored in Postgres when `DATABASE_URL` is set. A Supabase connection string can be used as `DATABASE_URL`, or as `SUPABASE_DB_URL` if `DATABASE_URL` is unset. Without either variable, the app writes a local PGlite database to `.pglite/`. If that directory is not writable, as on Vercel's read-only serverless filesystem, storage falls back to `/tmp/chicago-lead-pipe-guide`. That fallback keeps the quote form from crashing, but `/tmp` is not durable. Use Postgres for production quote storage.

## Vercel

- Framework: Next.js
- Node.js: 22.x
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `.next`

## Quote data

Submissions are written to the `quote_requests` table. There is no public admin page, so names, emails, and phone numbers are not exposed on the site. The site owner can export rows from the app database after publish.

## Build

```bash
npm run build
```
