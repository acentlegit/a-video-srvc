# Production Architecture Blueprint

## System topology

1. **Widgets (frontend apps)** run as independently deployed bundles and can be embedded in Element X widgets via iframe.
2. **Domain microservices** expose REST APIs through NestJS:
   - auth-service
   - vehicle-service
   - gps-service
   - trip-service
   - notification-service
3. **Realtime plane**:
   - MQTT broker for telemetry and domain events
   - WebSocket namespace for live dashboard feeds
4. **Data plane**:
   - PostgreSQL + Prisma schema and migrations

## Scaling strategy (10,000+ vehicles)

- Horizontal autoscaling per service with stateless NestJS pods
- MQTT broker clustering and retained message tuning
- Postgres read replicas for analytics-heavy workloads
- Hot telemetry partitioning by `vehicleId`
- Asynchronous alert fanout via notification-service subscribers

## Security controls

- JWT bearer tokens on all protected APIs
- Role checks via guards
- Input validation (`class-validator`) and centralized exception filtering
- Environment-based secret injection for JWT/database/MQTT credentials

## Observability recommendations

- OpenTelemetry instrumentation for request and message traces
- Structured logs emitted by middleware
- Metrics for:
  - GPS updates/sec
  - alert throughput
  - websocket active sessions
  - trip lifecycle transitions
