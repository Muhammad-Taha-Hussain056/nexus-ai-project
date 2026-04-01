---
name: TypeSafetyAudit
description: >
  Ensures codebase consistency by enforcing strict TypeScript types across all layers.
  Eliminates 'any' types, augments Express Request, and maps Mongoose models to frontend interfaces.
---

# TypeSafetyAudit Skill

## Purpose
This skill was used to enforce 100% TypeScript type safety across the NexusAI monorepo — eliminating all `any` types in controllers, middleware, and frontend hooks.

## What This Skill Does
- Extends Express `Request` via `backend/src/types/express.d.ts` to add `userId: string`
- Validates all Mongoose queries with `mongoose.isValidObjectId()` before ObjectId usage
- Maps backend model shapes to TypeScript interfaces consumed by the frontend
- Runs `tsc --noEmit` as a gate before any PR / deployment

## Applied To
| File | Problem Fixed |
|---|---|
| `auth.middleware.ts` | `req.user` was `any` → now typed via `express.d.ts` |
| `chat.controller.ts` | `id` param unchecked → now validated with `isValidObjectId` |
| `useAuth.tsx` | No `User` interface → added with `id`, `name`, `email`, `credits` |

## Invocation
Use `/type-safety-audit` as a Claude Code slash command to trigger this workflow.
