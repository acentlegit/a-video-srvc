type WidgetEventPayload = {
  source: string;
  type: string;
  payload?: unknown;
};

export const emitWidgetEvent = (event: WidgetEventPayload) => {
  if (typeof window === "undefined") {
    return;
  }

  window.parent?.postMessage(
    {
      channel: "fms-widget-event",
      ...event
    },
    "*"
  );
};

export const subscribeToWidgetEvents = (
  handler: (event: WidgetEventPayload) => void
) => {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const listener = (event: MessageEvent) => {
    if (
      typeof event.data !== "object" ||
      event.data === null ||
      event.data.channel !== "fms-widget-event"
    ) {
      return;
    }
    handler(event.data as WidgetEventPayload);
  };

  window.addEventListener("message", listener);
  return () => window.removeEventListener("message", listener);
};
