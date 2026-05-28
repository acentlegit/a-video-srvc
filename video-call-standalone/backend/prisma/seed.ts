import { PrismaClient, AlertType, TripStatus, UserRole, VehicleStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const manager = await prisma.user.upsert({
    where: { email: "manager@fleet.local" },
    update: {},
    create: {
      email: "manager@fleet.local",
      passwordHash: "$2b$10$examplehashforseed",
      firstName: "Fleet",
      lastName: "Manager",
      role: UserRole.FLEET_MANAGER
    }
  });

  const vehicle = await prisma.vehicle.upsert({
    where: { registrationNumber: "KA01AB1234" },
    update: {},
    create: {
      registrationNumber: "KA01AB1234",
      vehicleType: "Truck",
      insuranceExpiry: new Date("2027-01-15"),
      registrationExpiry: new Date("2028-04-01"),
      status: VehicleStatus.ACTIVE
    }
  });

  const driver = await prisma.driver.upsert({
    where: { licenseNumber: "DL-90887766" },
    update: {},
    create: {
      firstName: "Mira",
      lastName: "Shah",
      phone: "+1-555-1010",
      licenseNumber: "DL-90887766",
      licenseExpiry: new Date("2027-09-30"),
      assignedVehicleId: vehicle.id
    }
  });

  await prisma.trip.create({
    data: {
      vehicleId: vehicle.id,
      driverId: driver.id,
      status: TripStatus.IN_PROGRESS,
      startTime: new Date(),
      distanceKm: 124.3,
      durationMin: 165
    }
  });

  await prisma.fuelLog.create({
    data: {
      vehicleId: vehicle.id,
      driverId: driver.id,
      litres: 62.5,
      odometerKm: 89532,
      amount: 4820,
      timestamp: new Date()
    }
  });

  await prisma.maintenanceLog.create({
    data: {
      vehicleId: vehicle.id,
      maintenanceType: "Quarterly service",
      serviceDate: new Date("2026-04-10"),
      nextServiceDate: new Date("2026-07-10"),
      cost: 1420
    }
  });

  await prisma.alert.create({
    data: {
      type: AlertType.MAINTENANCE_DUE,
      severity: "HIGH",
      message: "Vehicle KA01AB1234 is due for maintenance in 3 days.",
      vehicleId: vehicle.id,
      driverId: driver.id
    }
  });

  await prisma.gPSLocation.create({
    data: {
      vehicleId: vehicle.id,
      latitude: 12.9716,
      longitude: 77.5946,
      speedKph: 52,
      heading: 136
    }
  });

  console.log(`Seeded fleet manager ${manager.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
