# NexusAI Model Marketplace

## Project Overview

A premium full-stack AI model marketplace platform where users can discover, compare, and deploy AI models through an intelligent chat interface. Built as an npm workspace monorepo with a Next.js frontend and Express/TypeScript backend.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS v4 |
| Backend | Express 4, TypeScript (ESM), MongoDB (Mongoose), Redis |
| Auth | JWT (RS256), bcryptjs |
| API Docs | Swagger / OpenAPI 3 (live at `/api-docs`) |
| Runtime | Node.js 22 (ESM `type: module`) |

## Architecture

```
Evaluation_Task/
├── frontend/          # Next.js 16 app (port 3000)
│   └── src/
│       ├── app/           # Next.js App Router pages
│       ├── components/    # ChatHub, Marketplace, Agents, Research
│       ├── hooks/         # useAuth (JWT session management)
│       └── lib/           # api.ts (Axios instance + interceptors)
├── backend/           # Express API server (port 5000)
│   └── src/
│       ├── controllers/   # auth, models, chat, agents, research
│       ├── middleware/    # authMiddleware (JWT verify → req.userId)
│       ├── models/        # Mongoose schemas: User, Conversation
│       ├── routes/        # RESTful route definitions
│       ├── config/        # db.ts (MongoDB), redis.ts
│       └── types/         # express.d.ts (Request augmentation)
└── CLAUDE.md
```

## Key Patterns

- **ESM Compliance**: Always use `.js` extension for backend imports (e.g., `import X from './foo.js'`).
- **Type Safety**: No `any` types. Use `req.userId` (string) via `express.d.ts` augmentation.
- **Auth Flow**: `POST /api/auth/register` → JWT → `Authorization: Bearer <token>` on all protected routes.
- **Chat Persistence**: `POST /api/chat/message` accepts `{ content, id?, modelId?, modelName? }`. `id` is optional (new conversation if omitted).

## Commands

```bash
# Install all workspace dependencies
npm install

# Start both frontend and backend (development)
npm run dev

# Start individually
npm run dev:frontend    # http://localhost:3000
npm run dev:backend     # http://localhost:5000

# Build all workspaces
npm run build

# API documentation (backend must be running)
open http://localhost:5000/api-docs
```

## Coding Conventions

- **Naming**: `camelCase` variables, `PascalCase` components/classes, `SCREAMING_SNAKE` env vars.
- **Imports**: Use absolute `@/` imports in frontend. Always `.js` extensions in backend.
- **Errors**: Controllers wrap logic in `try/catch` returning `{ message }` JSON.
- **API Responses**: `200` for GET success, `201` for POST creates, `400` bad input, `401` unauthorized, `404` not found, `500` server error.

## Known Gotchas

- **Redis**: Backend will log a warning if Redis is unreachable but continues to work (cache disabled).
- **MongoDB**: Ensure `MONGO_URI` is set in `backend/.env` before starting the server.
- **Port Conflicts**: If port 5000 is in use, set `PORT` in `backend/.env`.
- **Conversation ID**: Always validate with `mongoose.isValidObjectId(id)` before querying.