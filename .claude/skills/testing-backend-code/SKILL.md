---
name: testing-backend-code
description: Writing and running unit and integration tests using Jest and Supertest.
---
# Testing Standards
1. **Unit Tests**: Write Jest tests isolating services/utilities (`*.spec.ts`). Mock all external dependencies.
2. **Integration Tests**: Use Supertest for e2e controller testing (`*.e2e-spec.ts`).
3. **Coverage**: Enforce code coverage pipelines by running `npm run test:cov`.
