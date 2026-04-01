# Orchestrate a Full-Stack Integration

When the user asks to connect frontend and backend, follow these steps:

1. Audit the API endpoints in `backend/src/routes/` and `backend/src/controllers/`
2. Verify `frontend/src/lib/api.ts` has correct `baseURL` and JWT interceptors
3. Ensure all protected frontend calls pass `Authorization: Bearer <token>` header
4. Check `useAuth` hook manages login/register/logout state correctly
5. Validate every API response shape matches the frontend type interfaces
6. Run `npm run build` to confirm zero TypeScript errors across the monorepo
