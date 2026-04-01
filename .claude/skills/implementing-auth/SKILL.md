---
name: implementing-auth
description: Secure JWT authentication and Role-Based Access Control (RBAC) in NestJS.
---
# Auth & Security
1. **JWT Strategy**: Implement `@nestjs/passport` JWT strategy. Securely manage secrets via `.env`.
2. **Route Protection**: Apply `AuthGuard('jwt')` using `@UseGuards()`.
3. **RBAC**: Implement custom Role guards for fine-grained authorization at the controller/route level.
