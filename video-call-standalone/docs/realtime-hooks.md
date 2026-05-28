# Realtime Hooks and Streams

## Dashboard hook

- File: `apps/dashboard-widget/src/hooks/useRealtimeFleet.ts`
- Connects to websocket endpoint (`VITE_WS_URL`)
- Applies live updates for:
  - vehicle location events
  - alerts events
- Supports host-triggered refresh through widget event bridge

## MQTT sample publisher

- File: `backend/sample-mqtt-publisher.ts`
- Publishes sample messages to:
  - `fleet/location/{vehicleId}`
  - `fleet/alerts`

## Websocket events emitted

- `fleet/location`
- `fleet/alerts`
