import { Season } from "../../enums/Season";
import { Unit } from "../../enums/Unit";

export class CreateProductDto {
  name!: string;
  price!: number;
  season!: Season;
  description!: string;
  stock!: number;
  unit!: Unit;
}