---
name: FullStackIntegration
description: >
  Bridges the Next.js frontend and Express backend in the NexusAI monorepo.
  Ensures API contracts, JWT session propagation, and type-safe communication
  across all modules: Auth, Chat, Models, Agents, Research.
---

# FullStackIntegration Skill

## Purpose
This skill was used to build and verify the complete API integration between `frontend/` (Next.js) and `backend/` (Express) in the NexusAI monorepo.

## What This Skill Does
- Configures `frontend/src/lib/api.ts` with correct `baseURL` and JWT interceptors
- Validates all protected routes use `Authorization: Bearer <token>`
- Ensures backend responses match frontend type interfaces
- Verifies full session lifecycle: register → login → chat → logout

## Applied To
| Module | Frontend Component | Backend Endpoint |
|---|---|---|
| Auth | `useAuth.tsx` | `POST /api/auth/login` |
| Chat | `ChatHub.tsx` | `POST /api/chat/message` |
| Marketplace | `MarketplacePanel` | `GET /api/models` |
| Agents | `AgentsPanel` | `GET /api/agents` |
| Research | `ResearchPanel` | `GET /api/research` |

## Invocation
Use `/fullstack-integration` as a Claude Code slash command to trigger this workflow.
