import { Continent } from "../../enums/Continent";

export class CreateCountryDto {
  name!: string;
  code!: string;
  continent!: Continent;
}