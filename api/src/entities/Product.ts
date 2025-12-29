import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToOne,
} from "typeorm";
import { Season } from "../enums/Season";
import { Unit } from "../enums/Unit";
import type { OrderItem } from "./OrderItem";
import type { CartItem } from "./CartItem";
import type { Country } from "./Country";

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true, nullable: false })
  name!: string;

  @Column({ type: "decimal", precision: 10, scale: 2, nullable: false })
  price!: number;

  @Column({
    type: "enum",
    enum: Season,
    nullable: false,
  })
  season!: Season;

  @Column({ type: "text", nullable: false })
  description!: string;

  @Column({ type: "int", nullable: false })
  stock!: number;

  @Column({
    type: "enum",
    enum: Unit,
    nullable: false,
  })
  unit!: Unit;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @OneToMany("OrderItem", "product")
  orderItems!: OrderItem[];

  @OneToMany("CartItem", "product")
  cartItems!: CartItem[];

  @ManyToOne("Country", "products", {
    nullable: true,
  })
  country!: Country;
}
