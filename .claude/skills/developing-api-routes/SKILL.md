---
name: developing-api-routes
description: NestJS API routing, DTO validation, and standard HTTP responses.
---
# API Route Guidelines
1. **Controllers**: Use RESTful verbs (`@Get`, `@Post`, etc.). Delegate logic to Services.
2. **Validation**: Use DTOs with `class-validator` and apply a global `ValidationPipe`.
3. **Responses**: Return consistent JSON structures.
4. **Errors**: Always use NestJS `HttpException` classes for standard HTTP status codes.
