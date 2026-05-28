export enum UserRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  FLEET_MANAGER = "FLEET_MANAGER",
  DRIVER = "DRIVER",
  MAINTENANCE_STAFF = "MAINTENANCE_STAFF"
}

export enum VehicleStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  MAINTENANCE = "MAINTENANCE",
  IN_TRIP = "IN_TRIP"
}

export enum AlertType {
  INSURANCE_EXPIRY = "INSURANCE_EXPIRY",
  MAINTENANCE_DUE = "MAINTENANCE_DUE",
  SPEED_VIOLATION = "SPEED_VIOLATION",
  GEOFENCE_VIOLATION = "GEOFENCE_VIOLATION",
  LICENSE_EXPIRY = "LICENSE_EXPIRY"
}

export type Vehicle = {
  id: string;
  registrationNumber: string;
  vehicleType: string;
  insuranceExpiry: string;
  registrationExpiry: string;
  status: VehicleStatus;
  assignedDriverId?: string;
};

export type Driver = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  licenseNumber: string;
  licenseExpiry: string;
  assignedVehicleId?: string;
  status: "AVAILABLE" | "ON_TRIP" | "OFFLINE";
};

export type Trip = {
  id: string;
  vehicleId: string;
  driverId: string;
  status: "SCHEDULED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
  startTime?: string;
  endTime?: string;
  distanceKm?: number;
  durationMin?: number;
};

export type FuelLog = {
  id: string;
  vehicleId: string;
  driverId?: string;
  litres: number;
  odometerKm: number;
  amount: number;
  timestamp: string;
};

export type MaintenanceLog = {
  id: string;
  vehicleId: string;
  maintenanceType: string;
  cost: number;
  serviceDate: string;
  nextServiceDate: string;
  notes?: string;
};

export type FleetAlert = {
  id: string;
  type: AlertType;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  message: string;
  vehicleId?: string;
  driverId?: string;
  createdAt: string;
  resolvedAt?: string;
};

export type GPSLocation = {
  vehicleId: string;
  latitude: number;
  longitude: number;
  speedKph: number;
  heading: number;
  timestamp: string;
};

export type DashboardKpi = {
  totalVehicles: number;
  activeTrips: number;
  fuelUsageToday: number;
  maintenanceAlerts: number;
  activeDrivers: number;
};
