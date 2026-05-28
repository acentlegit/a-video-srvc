import { IsIn, IsOptional, IsString } from "class-validator";

export class CreateAlertDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsString()
  type!: string;

  @IsIn(["LOW", "MEDIUM", "HIGH", "CRITICAL"])
  severity!: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

  @IsString()
  message!: string;

  @IsOptional()
  @IsString()
  vehicleId?: string;

  @IsOptional()
  @IsString()
  driverId?: string;

  @IsOptional()
  @IsString()
  createdAt?: string;
}
