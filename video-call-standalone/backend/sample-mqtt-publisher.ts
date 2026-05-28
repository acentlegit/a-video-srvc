import { connect } from "mqtt";
import { MQTT_TOPICS } from "@fms/utils";

const client = connect(process.env.MQTT_URL ?? "mqtt://localhost:1883");

client.on("connect", () => {
  const locationMessage = {
    vehicleId: "vh-001",
    latitude: 12.9716,
    longitude: 77.5946,
    speedKph: 64,
    heading: 145,
    timestamp: new Date().toISOString()
  };

  const alertMessage = {
    id: `alert-${crypto.randomUUID()}`,
    type: "SPEED_VIOLATION",
    severity: "HIGH",
    message: "Vehicle vh-001 exceeded speed threshold (80 km/h).",
    vehicleId: "vh-001",
    createdAt: new Date().toISOString()
  };

  client.publish(MQTT_TOPICS.location("vh-001"), JSON.stringify(locationMessage));
  client.publish(MQTT_TOPICS.alerts, JSON.stringify(alertMessage));
  console.log("Published sample MQTT telemetry");
  client.end(true);
});
