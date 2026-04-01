# Perform a Type Safety Audit

When the user asks to enforce strict TypeScript across the codebase, follow these steps:

1. Search for all `any` usages: grep -r "any" backend/src --include="*.ts"
2. Check `backend/src/types/express.d.ts` — ensure `Request.userId` is typed as `string | undefined`
3. Validate all Mongoose models have proper TypeScript interfaces
4. Verify `mongoose.isValidObjectId()` is used before any ObjectId queries
5. In `frontend/src`, ensure all API response interfaces are defined in a `types/` folder
6. Run `npx tsc --noEmit` in both `frontend/` and `backend/` to catch all type errors
