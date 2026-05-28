import { Injectable, NotFoundException } from "@nestjs/common";
import type { Driver, FuelLog, MaintenanceLog, Vehicle } from "@fms/types";
import {
  dashboardKpi,
  drivers,
  fuelLogs,
  maintenanceLogs,
  vehicles
} from "./data/store";
import { CreateDriverDto } from "./dto/create-driver.dto";
import { CreateFuelLogDto } from "./dto/create-fuel-log.dto";
import { CreateMaintenanceLogDto } from "./dto/create-maintenance-log.dto";
import { CreateVehicleDto } from "./dto/create-vehicle.dto";

@Injectable()
export class FleetService {
  listVehicles() {
    return vehicles;
  }

  createVehicle(dto: CreateVehicleDto): Vehicle {
    const vehicle: Vehicle = {
      id: `vh-${crypto.randomUUID()}`,
      ...dto
    };
    vehicles.push(vehicle);
    dashboardKpi.totalVehicles = vehicles.length;
    return vehicle;
  }

  deleteVehicle(id: string) {
    const index = vehicles.findIndex((vehicle) => vehicle.id === id);
    if (index === -1) {
      throw new NotFoundException("Vehicle not found");
    }
    vehicles.splice(index, 1);
    dashboardKpi.totalVehicles = vehicles.length;
    return { success: true };
  }

  listDrivers() {
    return drivers;
  }

  createDriver(dto: CreateDriverDto): Driver {
    const driver: Driver = {
      id: `dr-${crypto.randomUUID()}`,
      ...dto
    };
    drivers.push(driver);
    dashboardKpi.activeDrivers = drivers.filter((item) => item.status !== "OFFLINE").length;
    return driver;
  }

  deleteDriver(id: string) {
    const index = drivers.findIndex((driver) => driver.id === id);
    if (index === -1) {
      throw new NotFoundException("Driver not found");
    }
    drivers.splice(index, 1);
    dashboardKpi.activeDrivers = drivers.filter((item) => item.status !== "OFFLINE").length;
    return { success: true };
  }

  listFuelLogs() {
    return fuelLogs;
  }

  createFuelLog(dto: CreateFuelLogDto): FuelLog {
    const log: FuelLog = {
      id: `fuel-${crypto.randomUUID()}`,
      ...dto,
      timestamp: new Date().toISOString()
    };
    fuelLogs.push(log);
    dashboardKpi.fuelUsageToday = fuelLogs.reduce((acc, item) => acc + item.litres, 0);
    return log;
  }

  listMaintenance() {
    return maintenanceLogs;
  }

  createMaintenance(dto: CreateMaintenanceLogDto): MaintenanceLog {
    const log: MaintenanceLog = {
      id: `mnt-${crypto.randomUUID()}`,
      ...dto
    };
    maintenanceLogs.push(log);
    dashboardKpi.maintenanceAlerts = maintenanceLogs.length;
    return log;
  }

  getDashboardKpis() {
    return dashboardKpi;
  }
}
