import { AlertType } from "@fms/types";
import { IsEnum, IsIn, IsOptional, IsString } from "class-validator";

export class CreateAlertDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsEnum(AlertType)
  type!: AlertType;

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
