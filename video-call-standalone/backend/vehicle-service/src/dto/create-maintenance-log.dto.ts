import { IsISO8601, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateMaintenanceLogDto {
  @IsString()
  vehicleId!: string;

  @IsString()
  maintenanceType!: string;

  @IsISO8601()
  serviceDate!: string;

  @IsISO8601()
  nextServiceDate!: string;

  @IsNumber()
  cost!: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
