import { WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import type { Server } from "socket.io";
import type { GPSLocation } from "@fms/types";

@WebSocketGateway({
  cors: true,
  namespace: "/realtime"
})
export class GpsGateway {
  @WebSocketServer()
  server!: Server;

  emitLocation(location: GPSLocation) {
    this.server.emit("fleet/location", {
      topic: "fleet/location",
      payload: location
    });
  }

  emitAlert(alert: unknown) {
    this.server.emit("fleet/alerts", {
      topic: "fleet/alerts",
      payload: alert
    });
  }
}
