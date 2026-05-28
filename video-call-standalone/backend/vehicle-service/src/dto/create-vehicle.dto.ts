import { IsEnum, IsISO8601, IsOptional, IsString } from "class-validator";
import { VehicleStatus } from "@fms/types";

export class CreateVehicleDto {
  @IsString()
  registrationNumber!: string;

  @IsString()
  vehicleType!: string;

  @IsISO8601()
  insuranceExpiry!: string;

  @IsISO8601()
  registrationExpiry!: string;

  @IsEnum(VehicleStatus)
  status!: VehicleStatus;

  @IsOptional()
  @IsString()
  assignedDriverId?: string;
}
