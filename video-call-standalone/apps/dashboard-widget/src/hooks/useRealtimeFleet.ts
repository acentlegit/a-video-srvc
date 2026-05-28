import { useEffect } from "react";
import type { FleetAlert, GPSLocation } from "@fms/types";
import { emitWidgetEvent, subscribeToWidgetEvents } from "@fms/utils";
import { useDashboardStore } from "../store/dashboard.store";

type RealtimeMessage =
  | {
      topic: "fleet/location";
      payload: GPSLocation;
    }
  | {
      topic: "fleet/alerts";
      payload: FleetAlert;
    };

export const useRealtimeFleet = () => {
  const applyLocation = useDashboardStore((state) => state.applyLocation);
  const pushAlert = useDashboardStore((state) => state.pushAlert);

  useEffect(() => {
    const socket = new WebSocket(
      import.meta.env.VITE_WS_URL ?? "ws://localhost:4010/realtime"
    );

    socket.onopen = () => {
      emitWidgetEvent({
        source: "dashboard-widget",
        type: "WIDGET_READY"
      });
    };

    socket.onmessage = (event) => {
      const message = JSON.parse(event.data) as RealtimeMessage;
      if (message.topic === "fleet/location") {
        applyLocation(message.payload);
      }
      if (message.topic === "fleet/alerts") {
        pushAlert(message.payload);
      }
    };

    const unsubscribe = subscribeToWidgetEvents((message) => {
      if (message.type === "REFRESH_WIDGET") {
        socket.send(JSON.stringify({ command: "sync_now" }));
      }
    });

    return () => {
      unsubscribe();
      socket.close();
    };
  }, [applyLocation, pushAlert]);
};
