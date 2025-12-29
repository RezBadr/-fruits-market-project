import { Season } from "../../enums/Season";
import { Unit } from "../../enums/Unit";

export class UpdateProductDto {
  name?: string;
  price?: number;
  season?: Season;
  description?: string;
  stock?: number;
  unit?: Unit;
}