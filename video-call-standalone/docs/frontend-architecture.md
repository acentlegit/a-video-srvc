# Frontend Architecture

## Widget apps

- `apps/dashboard-widget`: enterprise command-center layout, KPI cards, live map, alerts panel, analytics route
- `apps/vehicle-widget`: vehicle management module
- `apps/gps-widget`: live GPS map module
- `apps/maintenance-widget`: maintenance planning/reminder module
- `apps/alerts-widget`: alert feed module
- `apps/analytics-widget`: fleet reports and charts module

## Shared frontend packages

- `shared/types`: shared domain contracts
- `shared/utils`: Beam helpers, MQTT topic constants, widget event bridge
- `shared/ui-components`: reusable enterprise layout and card/panel primitives

## State and transport

- Zustand for local widget state stores
- Axios for REST API calls
- WebSocket stream consumption for live telemetry
- MQTT streams integrated from backend and reflected into websocket/widgets

## Dashboard UI composition

- Dark sidebar and top navbar (EnterpriseLayout)
- KPI cards
- MapLibre live map panel
- Alerts panel
- Recharts analytics visualizations
