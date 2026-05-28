import { Injectable } from "@nestjs/common";
import { connect } from "mqtt";
import type { Trip } from "@fms/types";
import { MQTT_TOPICS } from "@fms/utils";
import { CreateTripDto } from "./dto/create-trip.dto";

const trips: Trip[] = [];

@Injectable()
export class TripService {
  private readonly mqttClient = connect(
    process.env.MQTT_URL ?? "mqtt://localhost:1883"
  );

  list() {
    return trips;
  }

  create(dto: CreateTripDto) {
    const trip: Trip = {
      id: `trip-${crypto.randomUUID()}`,
      vehicleId: dto.vehicleId,
      driverId: dto.driverId,
      status: "SCHEDULED"
    };

    trips.push(trip);
    this.mqttClient.publish(MQTT_TOPICS.trips, JSON.stringify(trip));
    return trip;
  }

  start(id: string) {
    const trip = trips.find((entry) => entry.id === id);
    if (!trip) {
      return null;
    }
    trip.status = "IN_PROGRESS";
    trip.startTime = new Date().toISOString();
    this.mqttClient.publish(MQTT_TOPICS.trips, JSON.stringify(trip));
    return trip;
  }

  end(id: string, distanceKm: number) {
    const trip = trips.find((entry) => entry.id === id);
    if (!trip || !trip.startTime) {
      return null;
    }
    trip.status = "COMPLETED";
    trip.endTime = new Date().toISOString();
    trip.distanceKm = distanceKm;
    trip.durationMin = Math.round(
      (new Date(trip.endTime).getTime() - new Date(trip.startTime).getTime()) /
        1000 /
        60
    );
    this.mqttClient.publish(MQTT_TOPICS.trips, JSON.stringify(trip));
    return trip;
  }
}
