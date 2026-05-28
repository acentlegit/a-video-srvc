import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { JwtApiGuard } from "@fms/backend-common";
import { GpsService } from "./gps.service";
import { GpsGateway } from "./gps.gateway";
import { PublishLocationDto } from "./dto/publish-location.dto";

@ApiTags("GPS")
@ApiBearerAuth()
@UseGuards(JwtApiGuard)
@Controller("gps")
export class GpsController {
  constructor(
    private readonly gpsService: GpsService,
    private readonly gpsGateway: GpsGateway
  ) {}

  @Get("live")
  live() {
    return this.gpsService.listLive();
  }

  @Get("route-history")
  routeHistory() {
    return this.gpsService.listLive().map((location) => ({
      vehicleId: location.vehicleId,
      points: [
        {
          latitude: location.latitude - 0.015,
          longitude: location.longitude - 0.021
        },
        {
          latitude: location.latitude,
          longitude: location.longitude
        }
      ]
    }));
  }

  @Post("location")
  location(@Body() body: PublishLocationDto) {
    const event = this.gpsService.publishLocation(body);
    this.gpsGateway.emitLocation(event);
    return event;
  }

  @Post("geofence-alert")
  geofenceAlert(@Body() body: { vehicleId: string; fence: string; reason: string }) {
    const alert = {
      id: `alert-${crypto.randomUUID()}`,
      type: "GEOFENCE_VIOLATION",
      severity: "HIGH",
      message: `${body.vehicleId} breached geofence ${body.fence}: ${body.reason}`,
      vehicleId: body.vehicleId,
      createdAt: new Date().toISOString()
    };
    this.gpsGateway.emitAlert(alert);
    return alert;
  }
}
