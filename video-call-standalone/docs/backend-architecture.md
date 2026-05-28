# Backend Architecture

## Services

- `auth-service`: login, token issuance, RBAC
- `vehicle-service`: vehicles, drivers, fuel logs, maintenance logs, dashboard KPIs
- `gps-service`: GPS ingestion, route/geofence endpoints, websocket broadcast
- `trip-service`: trip lifecycle and distance/duration calculations
- `notification-service`: alerts APIs and MQTT-driven notifications
- `common`: shared middleware/filter/guards

## Runtime patterns

- NestJS REST APIs with DTO validation and Swagger docs
- Shared JWT verification guard for protected routes
- Global HTTP exception filter + request logging middleware
- Event publishing/subscribing through MQTT

## Realtime path

1. GPS/trip/alert event generated from service endpoint or subscriber
2. Event published to MQTT topic (`fleet/*`)
3. Realtime gateway emits websocket payload
4. Widgets consume websocket stream and update local state
