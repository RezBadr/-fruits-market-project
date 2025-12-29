import { Season } from "../../enums/Season";
import { Unit } from "../../enums/Unit";

export class CreateUserDto {
  name!: string;
  email!: string;
  password!: string;
}