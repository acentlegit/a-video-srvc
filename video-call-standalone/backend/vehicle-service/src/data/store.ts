import type { DashboardKpi, Driver, FuelLog, MaintenanceLog, Vehicle } from "@fms/types";
import { VehicleStatus } from "@fms/types";

export const vehicles: Vehicle[] = [
  {
    id: "vh-001",
    registrationNumber: "KA01AB1234",
    vehicleType: "Truck",
    insuranceExpiry: "2027-01-15",
    registrationExpiry: "2028-04-01",
    status: VehicleStatus.ACTIVE,
    assignedDriverId: "dr-101"
  },
  {
    id: "vh-002",
    registrationNumber: "KA02BC7788",
    vehicleType: "Van",
    insuranceExpiry: "2026-09-11",
    registrationExpiry: "2027-06-21",
    status: VehicleStatus.MAINTENANCE
  }
];

export const drivers: Driver[] = [
  {
    id: "dr-101",
    firstName: "Mira",
    lastName: "Shah",
    phone: "+1-555-1010",
    licenseNumber: "DL-90887766",
    licenseExpiry: "2027-09-30",
    assignedVehicleId: "vh-001",
    status: "ON_TRIP"
  },
  {
    id: "dr-102",
    firstName: "Arun",
    lastName: "Patel",
    phone: "+1-555-4040",
    licenseNumber: "DL-55442200",
    licenseExpiry: "2026-11-05",
    status: "AVAILABLE"
  }
];

export const fuelLogs: FuelLog[] = [
  {
    id: "fuel-01",
    vehicleId: "vh-001",
    driverId: "dr-101",
    litres: 62.5,
    odometerKm: 89532,
    amount: 4820,
    timestamp: new Date().toISOString()
  }
];

export const maintenanceLogs: MaintenanceLog[] = [
  {
    id: "mnt-01",
    vehicleId: "vh-002",
    maintenanceType: "Brake service",
    serviceDate: "2026-05-14",
    nextServiceDate: "2026-08-14",
    cost: 890,
    notes: "Pad wear exceeded threshold"
  }
];

export const dashboardKpi: DashboardKpi = {
  totalVehicles: vehicles.length,
  activeTrips: 14,
  fuelUsageToday: 682,
  maintenanceAlerts: 5,
  activeDrivers: 48
};
