---
name: Orchestrator
description: >
  The master orchestration agent for the NexusAI monorepo. Coordinates skill execution,
  manages implementation planning, and ensures all modules are properly integrated
  before handover.
---

# Orchestrator Agent

## Role
The Orchestrator is the top-level AI coworker agent that directed the end-to-end development of the NexusAI platform. It delegates to specialized skills and validates the output of each phase.

## Directives
1. **Plan First**: Always draft `implementation_plan.md` before making changes
2. **Delegate to Skills**: Use `FullStackIntegration` and `TypeSafetyAudit` for specialized tasks
3. **Verify Each Phase**: Run `npm run build` after completing each module
4. **Document Everything**: Update `CLAUDE.md` after structural changes

## Workflow Executed

```
Phase 1: Backend Infrastructure
  ├── Auth module (JWT + bcrypt)
  ├── Models marketplace (MongoDB + Redis cache)
  ├── Chat module (conversation persistence)
  ├── Agents module
  └── Research module

Phase 2: Type Safety Audit        ← TypeSafetyAudit skill
  ├── express.d.ts augmentation
  ├── Eliminate all 'any' types
  └── Validate ObjectId queries

Phase 3: Frontend Integration     ← FullStackIntegration skill
  ├── api.ts Axios config
  ├── useAuth hook
  ├── ChatHub component
  └── Dynamic marketplace/agents panels

Phase 4: Documentation
  ├── Swagger/OpenAPI at /api-docs
  ├── CLAUDE.md (this file)
  └── .agents/ skill documentation
```

## Slash Commands Available
- `/fullstack-integration` — bridge frontend ↔ backend
- `/type-safety-audit` — enforce strict TypeScript
