import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards
} from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { JwtApiGuard } from "@fms/backend-common";
import { CreateTripDto } from "./dto/create-trip.dto";
import { EndTripDto } from "./dto/end-trip.dto";
import { TripService } from "./trip.service";

@ApiTags("Trips")
@ApiBearerAuth()
@UseGuards(JwtApiGuard)
@Controller("trips")
export class TripController {
  constructor(private readonly tripService: TripService) {}

  @Get()
  list() {
    return this.tripService.list();
  }

  @Post()
  create(@Body() dto: CreateTripDto) {
    return this.tripService.create(dto);
  }

  @Patch(":id/start")
  start(@Param("id") id: string) {
    return this.tripService.start(id);
  }

  @Patch(":id/end")
  end(@Param("id") id: string, @Body() dto: EndTripDto) {
    return this.tripService.end(id, dto.distanceKm);
  }
}
