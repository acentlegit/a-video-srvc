import { IsNumber, IsOptional, IsString } from "class-validator";

export class CreateFuelLogDto {
  @IsString()
  vehicleId!: string;

  @IsOptional()
  @IsString()
  driverId?: string;

  @IsNumber()
  litres!: number;

  @IsNumber()
  odometerKm!: number;

  @IsNumber()
  amount!: number;
}
