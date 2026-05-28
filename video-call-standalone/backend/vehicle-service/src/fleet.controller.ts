import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards
} from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { JwtApiGuard } from "@fms/backend-common";
import { FleetService } from "./fleet.service";
import { CreateDriverDto } from "./dto/create-driver.dto";
import { CreateFuelLogDto } from "./dto/create-fuel-log.dto";
import { CreateMaintenanceLogDto } from "./dto/create-maintenance-log.dto";
import { CreateVehicleDto } from "./dto/create-vehicle.dto";

@ApiTags("Fleet")
@ApiBearerAuth()
@UseGuards(JwtApiGuard)
@Controller()
export class FleetController {
  constructor(private readonly fleetService: FleetService) {}

  @Get("vehicles")
  listVehicles() {
    return this.fleetService.listVehicles();
  }

  @Post("vehicles")
  createVehicle(@Body() dto: CreateVehicleDto) {
    return this.fleetService.createVehicle(dto);
  }

  @Delete("vehicles/:id")
  deleteVehicle(@Param("id") id: string) {
    return this.fleetService.deleteVehicle(id);
  }

  @Get("drivers")
  listDrivers() {
    return this.fleetService.listDrivers();
  }

  @Post("drivers")
  createDriver(@Body() dto: CreateDriverDto) {
    return this.fleetService.createDriver(dto);
  }

  @Delete("drivers/:id")
  deleteDriver(@Param("id") id: string) {
    return this.fleetService.deleteDriver(id);
  }

  @Get("fuel")
  listFuelLogs() {
    return this.fleetService.listFuelLogs();
  }

  @Post("fuel")
  createFuelLog(@Body() dto: CreateFuelLogDto) {
    return this.fleetService.createFuelLog(dto);
  }

  @Get("maintenance")
  listMaintenanceLogs() {
    return this.fleetService.listMaintenance();
  }

  @Post("maintenance")
  createMaintenanceLog(@Body() dto: CreateMaintenanceLogDto) {
    return this.fleetService.createMaintenance(dto);
  }

  @Get("dashboard/kpis")
  getDashboardKpis() {
    return this.fleetService.getDashboardKpis();
  }
}
