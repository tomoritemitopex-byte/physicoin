# PHYSI (legacy v2)

This is the old version of PHYSI. The live app is built on
[physicoin-v3](https://github.com/tomoritemitopex-byte/physicoin-v3) — go there for the current code.

PHYSI lets students post campus timetable changes (a hall moved, a lecturer is late) and have
coursemates confirm them. Confirmed changes feed the timetable. This repo is kept for reference.

## Stack

Next.js 14, Tailwind, Neon serverless Postgres. The database uses isolated `physi_*` tables and
`scripts/migrate.mjs` applies the schema at build time.

## Run it

You need Node 22 and a Postgres `DATABASE_URL` (a free Neon database works).

```bash
nvm use 22
cp .env.example .env.local   # put your DATABASE_URL in here
npm install
npm run build                # applies migrations, then builds
npm run dev
```

`npm run dev` starts the app on localhost:3000. Without a `DATABASE_URL` the build still passes
and the app runs with empty feeds.
