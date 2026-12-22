# CouponHub — Public Marketplace (Full Stack)

Public-facing CouponHub marketplace built from the finalized designs, now backed
by **MySQL** via **mysql2** (no ORM). The UI is unchanged — every page that used
mock data now reads from the database through a typed repository layer, and the
same repositories are exposed as HTTP APIs.

## Stack
- **Next.js 16** (App Router) · React 19 · TypeScript
- **Tailwind CSS v4** (design tokens in `globals.css` `@theme`)
- **MySQL 8 / MariaDB** via **mysql2/promise** (raw SQL, no ORM)
- lucide-react · self-hosted Inter (`@fontsource-variable/inter`)

## Prerequisites
- Node 18.18+ (tested on 22)
- A running MySQL 8 or MariaDB instance

## Setup
```bash
npm install
cp .env.example .env.local      # then edit credentials
npm run db:setup                # applies db/schema.sql + db/seed.sql
npm run dev                     # http://localhost:3000
```
`npm run db:setup` creates every table and loads seed data identical to the
original mock content, so the site looks the same — now served from the DB.

Environment variables (`.env.local`):
```
DATABASE_HOST=127.0.0.1
DATABASE_PORT=3306
DATABASE_USER=couponhub
DATABASE_PASSWORD=your_password
DATABASE_NAME=couponhub
```

## Architecture — how data flows
```
DB (MySQL)
  └─ src/lib/db.ts                 mysql2 connection pool + query helpers
       └─ src/server/repositories  typed SQL → domain types (map snake_case → camelCase)
            ├─ used directly by async Server Components (pages)  ← no HTTP hop
            └─ used by API route handlers (src/app/api/*)        ← HTTP for clients
```
Pages call repositories **directly** (fast, server-side) rather than fetching
their own API — the idiomatic App Router pattern. The `/api/*` routes wrap the
same repositories so external clients (or a future mobile app) get the same data.

## API routes
| Method | Route             | Returns                                                        |
|--------|-------------------|---------------------------------------------------------------|
| GET    | `/api/stores`     | `{ stores, trendingBrands, trustedBrands }`                   |
| GET    | `/api/coupons`    | `{ hero, featured, trustBar }`                                |
| GET    | `/api/deals`      | `{ deals }`                                                   |
| GET    | `/api/blog`       | `{ featuredArticle, latestArticles, guides, categories, … }` |
| POST   | `/api/newsletter` | `{ subscribed, alreadySubscribed }` — validates + de-dupes    |

## Structure (backend additions)
```
db/
├─ schema.sql               # all tables
└─ seed.sql                 # seed data (mirrors original mock content)
scripts/db-setup.mjs        # npm run db:setup
src/
├─ lib/db.ts                # mysql2 pool + query() / queryOne()
├─ server/repositories/     # stores / coupons / deals / blog / newsletter
└─ app/api/                 # route handlers (stores, coupons, deals, blog, newsletter)
```

## What moved to the DB vs. what stayed
- **In the database (dynamic content):** stores, trending & trusted brands,
  coupons (hero + featured), trust bar, deals, blog articles, guides, categories,
  trending-this-week, tags, upcoming sales.
- **Still static app config (not content):** nav links & footer columns
  (`src/data/navigation.ts`) and the Deals filter controls
  (`src/data/deals.ts`) — these are UI structure, not marketplace data.

## Notes
- Pages are `dynamic` (`force-dynamic`) so they read fresh DB data per request
  and the production build never needs a DB connection.
- The newsletter API is live; wiring the footer form to it is a one-line `fetch`
  (left untouched to keep the UI exactly as delivered).
- Verified end-to-end against MariaDB: all routes, page rendering, and the
  newsletter write path.

## Admin panel (`/admin`)
Content management for stores, coupons, deals, homepage blocks, blog cards and
newsletter subscribers.

**One-time setup**
1. Add a session secret (at least 32 random characters) to `.env` / `.env.local`:
   ```
   SESSION_SECRET=<output of: node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))">
   ```
2. Apply the admin migration — **on an existing database use this, never `db:setup`**
   (`db:setup` drops every table):
   ```bash
   npm run db:migrate
   ```
3. Create the first admin (prompts for a password, min 12 chars):
   ```bash
   npm run admin:create -- you@example.com --name="Your Name"
   ```
   Re-running it for the same email resets the password and signs out that
   user's existing sessions. Use `--role=editor` for content-only accounts.
4. Sign in at `/admin/login`.

**Roles:** `admin` — everything, including subscribers and CSV export.
`editor` — all content sections, no subscriber data.

**How it fits together**
- `db/migrations/*.sql` — additive migrations, tracked in `schema_migrations`.
- `src/server/auth/` — scrypt password hashing, signed session cookie (8 h),
  `requireStaff()` / `requireAdmin()` checks, in-memory login rate limit.
- `src/server/admin/resources.ts` — one entry per editable table (fields,
  validation, list columns). Adding a section = adding an entry here.
- `src/server/admin/crud.ts` — generic, parameterised CRUD driven by that config.
- `src/app/admin/actions.ts` — Server Actions; each one checks auth itself.
- `src/proxy.ts` only redirects visitors with no session cookie; it is not the
  security boundary.

## Next steps (auth phase)
`users` and `newsletter_subscribers` tables exist. The OTP/JWT + bcrypt login
flow is the natural next slice: add `/api/auth/request-otp` + `/api/auth/verify`,
issue a JWT, and wire the existing (currently mocked) LoginModal to them.
