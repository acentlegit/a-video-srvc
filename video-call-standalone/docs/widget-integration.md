# Element Widget Integration Guide

## Widget requirements implemented

- Responsive layouts (dashboard + domain widgets)
- iframe-safe embedding
- Realtime updates through WebSocket + MQTT-backed APIs
- Cross-widget event communication via `postMessage`

## Widget event channel

- Channel: `fms-widget-event`
- Utility methods:
  - `emitWidgetEvent(...)`
  - `subscribeToWidgetEvents(...)`
- Location: `shared/utils/src/widget-bridge.ts`

## Example iframe embed

```html
<iframe
  src="https://fleet.example.com/widgets/dashboard"
  title="Fleet Dashboard"
  style="width:100%;height:720px;border:0"
></iframe>
```

## Example host event listener

```ts
window.addEventListener("message", (event) => {
  if (event.data?.channel !== "fms-widget-event") {
    return;
  }
  console.log("Widget event", event.data.type, event.data.payload);
});
```

## Matrix/Element notes

- Expose each widget as a stable URL
- Register them through the Element widget system using `apps/widget-manifest.json`
- Use postMessage channel for host-widget coordination (selection, refresh, acknowledgment events)
