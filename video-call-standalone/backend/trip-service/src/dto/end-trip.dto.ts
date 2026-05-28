import { IsNumber } from "class-validator";

export class EndTripDto {
  @IsNumber()
  distanceKm!: number;
}
