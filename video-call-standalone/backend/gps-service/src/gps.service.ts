import { Injectable } from "@nestjs/common";
import { connect } from "mqtt";
import type { GPSLocation } from "@fms/types";
import { MQTT_TOPICS } from "@fms/utils";

const locations: GPSLocation[] = [
  {
    vehicleId: "vh-001",
    latitude: 12.9716,
    longitude: 77.5946,
    speedKph: 52,
    heading: 136,
    timestamp: new Date().toISOString()
  }
];

@Injectable()
export class GpsService {
  private readonly mqttClient = connect(
    process.env.MQTT_URL ?? "mqtt://localhost:1883"
  );

  listLive() {
    return locations;
  }

  publishLocation(input: GPSLocation) {
    const existing = locations.findIndex(
      (location) => location.vehicleId === input.vehicleId
    );
    if (existing >= 0) {
      locations[existing] = input;
    } else {
      locations.push(input);
    }
    this.mqttClient.publish(
      MQTT_TOPICS.location(input.vehicleId),
      JSON.stringify(input)
    );
    return input;
  }
}
