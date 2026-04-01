---
name: orchestrating-microservices
description: NestJS microservices and message broker orchestration.
---
# Microservice Patterns
1. **Config**: Setup `ClientsModule` correctly for broker routing.
2. **Events**: Use `client.emit()` for async jobs. Handle incoming payloads via `@EventPattern()`.
3. **Resilience**: Implement built-in queue retries, dead-letter exchanges, and robust logging.
