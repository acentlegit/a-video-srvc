import { IsNumber, IsString } from "class-validator";

export class PublishLocationDto {
  @IsString()
  vehicleId!: string;

  @IsNumber()
  latitude!: number;

  @IsNumber()
  longitude!: number;

  @IsNumber()
  speedKph!: number;

  @IsNumber()
  heading!: number;

  @IsString()
  timestamp!: string;
}
