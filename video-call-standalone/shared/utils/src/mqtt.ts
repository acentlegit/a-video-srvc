export const MQTT_TOPICS = {
  vehicles: "fleet/vehicles",
  trips: "fleet/trips",
  alerts: "fleet/alerts",
  location: (vehicleId: string) => `fleet/location/${vehicleId}`,
  driverStatus: "fleet/drivers/status"
} as const;

export const MQTT_QOS = {
  telemetry: 0,
  command: 1,
  criticalAlert: 2
} as const;

export type MqttTopicName =
  | typeof MQTT_TOPICS.vehicles
  | typeof MQTT_TOPICS.trips
  | typeof MQTT_TOPICS.alerts
  | typeof MQTT_TOPICS.driverStatus
  | `fleet/location/${string}`;
