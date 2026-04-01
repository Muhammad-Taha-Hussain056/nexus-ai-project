---
name: optimizing-performance
description: API speed improvements, Redis caching, and database indexing.
---
# Performance Tuning
1. **Caching**: Implement `@nestjs/cache-manager` linked to Redis. Set sensible TTLs on volatile endpoints.
2. **Database**: Prevent N+1 queries with loaders/joins. Add secondary indexes for frequently filtered columns.
3. **Profiling**: Regularly identify and isolate high-latency methods.
