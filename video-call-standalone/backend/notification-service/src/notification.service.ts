import { Injectable, OnModuleInit } from "@nestjs/common";
import { connect } from "mqtt";
import type { FleetAlert } from "@fms/types";
import { AlertType } from "@fms/types";
import { MQTT_TOPICS } from "@fms/utils";

const alerts: FleetAlert[] = [
  {
    id: "alert-01",
    type: AlertType.MAINTENANCE_DUE,
    severity: "HIGH",
    message: "Vehicle KA02BC7788 service due in 2 days.",
    vehicleId: "vh-002",
    createdAt: new Date().toISOString()
  }
];

@Injectable()
export class NotificationService implements OnModuleInit {
  private readonly mqttClient = connect(
    process.env.MQTT_URL ?? "mqtt://localhost:1883"
  );

  onModuleInit() {
    this.mqttClient.subscribe(MQTT_TOPICS.alerts);
    this.mqttClient.on("message", (topic, payload) => {
      if (topic !== MQTT_TOPICS.alerts) {
        return;
      }
      try {
        const alert = JSON.parse(payload.toString()) as FleetAlert;
        alerts.unshift(alert);
      } catch {
        // ignore malformed messages
      }
    });
  }

  list() {
    return alerts;
  }

  create(alert: Omit<FleetAlert, "id" | "createdAt"> & { id: string; createdAt: string }) {
    alerts.unshift(alert);
    this.mqttClient.publish(MQTT_TOPICS.alerts, JSON.stringify(alert));
    return alert;
  }
}
