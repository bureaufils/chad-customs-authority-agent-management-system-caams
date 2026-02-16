

# Chad Customs Authorization

A full-stack web application built with React, TypeScript, and Cloudflare Workers featuring authentication, session management, and CRUD operations — all deployed to the edge.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bureaufils/chad-customs-authority-agent-management-system-caams)

## Features

- **Authentication System** — Email/password registration, login, JWT sessions, and account security (lockout after failed attempts)
- **Session Management** — Secure token-based sessions with revocation, multi-device support, and automatic expiry
- **CRUD API** — Ready-to-use items API with filtering, pagination, sorting, and bulk operations
- **Edge Deployment** — Runs on Cloudflare Workers with D1 (SQL), KV storage, and global distribution
- **Modern Frontend** — React 18, React Router, TanStack Query, Tailwind CSS, and 46+ shadcn/ui components
- **Dark Mode** — System-aware theme toggle with persistent preference
- **Type Safety** — End-to-end TypeScript across frontend and backend
- **Security** — Rate limiting, secure headers, password hashing (bcrypt), and JWT verification

## Tech Stack

**Frontend:** React 18 · TypeScript · Tailwind CSS · shadcn/ui · Framer Motion · React Router · TanStack Query · Zustand

**Backend:** Cloudflare Workers · Hono · Drizzle ORM · D1 (SQLite) · KV Namespace

**Auth:** bcryptjs · jose (JWT) · Secure session management

## Prerequisites

- [Bun](https://bun.sh/) (v1.0+)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/) (`bun add -g wrangler`)
- A Cloudflare account

## Getting Started

### 1. Clone & Install

```bash
git clone <repository-url>
cd chad-customs-authori
bun install
```

### 2. Configure Cloudflare Resources

Create a D1 database and KV namespaces:

```bash
wrangler d1 create chad-customs-db
wrangler kv namespace create SESSIONS
wrangler kv namespace create CACHE
```

Update `wrangler.jsonc` with the returned IDs for `database_id`, `KV_SESSIONS_ID`, and `KV_CACHE_ID`.

### 3. Run Database Migrations

```bash
bunx drizzle-kit generate
wrangler d1 migrations apply chad-customs-db --local
```

### 4. Start Development

```bash
bun run dev
```

The app runs at `http://localhost:3000` with HMR and the Workers backend.

## Project Structure

```
├── src/                  # React frontend
│   ├── components/       # UI components (shadcn/ui + custom)
│   ├── hooks/            # React hooks (auth, theme, mobile)
│   ├── lib/              # API client, utilities
│   └── pages/            # Route pages
├── worker/               # Cloudflare Worker backend
│   ├── database/         # Drizzle schema, services
│   ├── auth.ts           # JWT, sessions, password utils
│   ├── userRoutes.ts     # API route definitions
│   └── index.ts          # Worker entry point
└── wrangler.jsonc        # Cloudflare configuration
```

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout current session |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/me` | Update profile |
| GET | `/api/items` | List items (filtered, paginated) |
| POST | `/api/items` | Create item |
| GET | `/api/items/:id` | Get item |
| PUT | `/api/items/:id` | Update item |
| DELETE | `/api/items/:id` | Delete item |
| GET | `/api/health` | Health check |

## Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start dev server |
| `bun run build` | Production build |
| `bun run deploy` | Build & deploy to Cloudflare |
| `bun run test` | Run tests |
| `bun run lint` | Lint codebase |

## Deployment

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bureaufils/chad-customs-authority-agent-management-system-caams)

### Manual Deployment

1. Ensure `wrangler.jsonc` has valid resource IDs
2. Set a secure `JWT_SECRET` via Wrangler secrets:

```bash
wrangler secret put JWT_SECRET
```

3. Apply migrations to production D1:

```bash
wrangler d1 migrations apply chad-customs-db --remote
```

4. Deploy:

```bash
bun run deploy
```

## License

MIT