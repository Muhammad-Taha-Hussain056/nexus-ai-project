---
name: nest-guidelines
description: Enforces NestJS best practices when writing or reviewing code in this backend project.
---

When writing, refactoring, or reviewing NestJS code in this project, you must follow these guidelines:

1. **Dependency Injection**: Always use constructor-based dependency injection. Do not instantiate services manually.
2. **Modules**: Keep modules organized by feature. Each feature module should be self-contained.
3. **DTOs**: Always use Data Transfer Objects (DTOs) with `@nestjs/swagger`, `class-validator`, and `class-transformer` for request validation and documentation.
4. **Controllers**: Controllers should only handle HTTP routing, DTO validation, and generating responses. Delegate all business logic to services.
5. **Error Handling**: Use NestJS built-in standard Exceptions (e.g., `NotFoundException`, `BadRequestException`) instead of throwing plain errors.
