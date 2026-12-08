# itue301-exam-24dce117-B

## Scaling Analysis

If MediSlot runs on three backend instances behind a load balancer:

1. Node-cache is stored separately in each instance, so cached data may become inconsistent. Redis can provide shared caching.
2. EventEmitter works only within one instance. A message queue such as RabbitMQ can distribute reminder events.
3. Two instances may accept the same appointment slot simultaneously. MongoDB transactions and database-level protection are needed to prevent double booking.
4. The backend should remain stateless, using JWT authentication and shared services for caching and events.
