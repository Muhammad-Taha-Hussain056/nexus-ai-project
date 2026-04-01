---
name: enforcing-security
description: Backend security configurations, Helmet, CORS, and encryption.
---
# Security Configurations
1. **Middleware**: Apply `helmet()` and establish strict CORS policies.
2. **Sanitization**: Strip and transform malicious payloads globally at the DTO level.
3. **Cryptography**: Hash all passwords (e.g., via `bcrypt`) and securely encrypt PII fields.
