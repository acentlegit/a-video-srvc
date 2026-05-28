# Fleet Management System (FMS) Monorepo

Production-focused Fleet Management System built with:

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Zustand, React Router, Axios, MapLibre GL JS, Recharts
- **Backend:** Node.js, NestJS, PostgreSQL, Prisma ORM, JWT auth, MQTT, WebSockets, REST APIs
- **Infrastructure:** Docker, monorepo workspaces, environment-driven configuration
- **Realtime/Collaboration:** Beam-style event architecture, MQTT topic streams, Element iframe widget integration

---

## Monorepo structure

```text
apps/
  dashboard-widget/
  vehicle-widget/
  gps-widget/
  maintenance-widget/
  alerts-widget/
  analytics-widget/
backend/
  auth-service/
  vehicle-service/
  gps-service/
  trip-service/
  notification-service/
  common/
  prisma/
  api-contracts/
shared/
  ui-components/
  types/
  utils/
infra/
  mosquitto.conf
```

---

## Features covered

### Authentication + RBAC
- JWT login endpoint (`auth-service`)
- Role support:
  - `SUPER_ADMIN`
  - `FLEET_MANAGER`
  - `DRIVER`
  - `MAINTENANCE_STAFF`
- Guard-based API protection on domain services

### Vehicle Management
- Add/list/delete vehicles
- Registration, insurance expiry, registration expiry, status

### Driver Management
- Add/list/delete drivers
- License metadata and expiry data
- Vehicle assignment field

### GPS Tracking
- Live locations endpoint
- Route history endpoint
- Geofence alert event endpoint
- WebSocket realtime stream namespace: `/realtime`

### Trip Management
- Create trip
- Start trip
- End trip with distance + duration calculations
- MQTT publish on trip lifecycle updates

### Fuel Management
- Fuel log APIs
- KPI fuel usage tracking

### Maintenance Management
- Maintenance schedules/history APIs
- Maintenance KPI alerts

### Alerts & Notifications
- Alerts REST APIs
- MQTT subscribe/publish on `fleet/alerts`

### Reports & Analytics
- Dashboard KPIs endpoint
- Recharts analytics widgets and dashboard route

---

## Realtime event architecture

### MQTT topics

- `fleet/vehicles`
- `fleet/trips`
- `fleet/alerts`
- `fleet/location/{vehicleId}`
- `fleet/drivers/status`

### WebSocket streams

- GPS service emits:
  - `fleet/location`
  - `fleet/alerts`

### Beam-style concepts

Implemented in `shared/utils/src/beam.ts`:
- Page object factory
- Event payload model with correlation IDs
- Event-driven synchronization primitives

---

## Element widget integration

All widgets are independently embeddable in iframe contexts and communicate through:

- `window.parent.postMessage(...)`
- channel: `fms-widget-event`
- helper utilities in `shared/utils/src/widget-bridge.ts`

Widget discovery manifest: `apps/widget-manifest.json`

---

## Database schema (Prisma)

`backend/prisma/schema.prisma` includes:

- `User`
- `Vehicle`
- `Driver`
- `Trip`
- `FuelLog`
- `MaintenanceLog`
- `Alert`
- `GPSLocation`

Seed script:

```bash
npm run seed
```

---

## API contracts and docs

- Service Swagger docs:
  - Auth: `http://localhost:4001/api/docs`
  - Vehicle: `http://localhost:4002/api/docs`
  - GPS: `http://localhost:4003/api/docs`
  - Trip: `http://localhost:4004/api/docs`
  - Notification: `http://localhost:4005/api/docs`
- Contract summary file: `backend/api-contracts/openapi.yaml`

---

## Local development

1. Install dependencies:

```bash
npm install
```

2. Copy environment template:

```bash
cp .env.example .env
```

3. Run all workspace dev servers:

```bash
npm run dev
```

4. Or run selected services/widgets:

```bash
npm run dev -w @fms/auth-service
npm run dev -w @fms/vehicle-service
npm run dev -w @fms/gps-service
npm run dev -w @fms/trip-service
npm run dev -w @fms/notification-service
npm run dev -w @fms/dashboard-widget
```

5. Publish sample MQTT messages:

```bash
npm run mqtt:sample
```

---

## Docker deployment

Start platform stack:

```bash
docker compose up --build
```

This launches:
- PostgreSQL
- Mosquitto MQTT broker (TCP + WebSocket listener)
- Auth/Vehicle/GPS/Trip/Notification services
- Dashboard widget container

---

## Production notes

- Replace demo credential strategy in `auth-service` with database-backed users + password hashing.
- Add migration pipelines (`prisma migrate deploy`) in CI.
- Introduce API gateway / service mesh for cross-service auth and observability.
- Add integration tests for MQTT/WebSocket event flows and widget embedding contracts.
