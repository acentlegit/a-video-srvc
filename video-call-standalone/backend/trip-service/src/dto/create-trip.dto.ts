import { IsString } from "class-validator";

export class CreateTripDto {
  @IsString()
  vehicleId!: string;

  @IsString()
  driverId!: string;
}
