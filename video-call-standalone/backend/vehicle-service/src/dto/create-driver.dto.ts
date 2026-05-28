import { IsIn, IsISO8601, IsOptional, IsString } from "class-validator";

export class CreateDriverDto {
  @IsString()
  firstName!: string;

  @IsString()
  lastName!: string;

  @IsString()
  phone!: string;

  @IsString()
  licenseNumber!: string;

  @IsISO8601()
  licenseExpiry!: string;

  @IsOptional()
  @IsString()
  assignedVehicleId?: string;

  @IsIn(["AVAILABLE", "ON_TRIP", "OFFLINE"])
  status!: "AVAILABLE" | "ON_TRIP" | "OFFLINE";
}
