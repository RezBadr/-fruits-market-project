import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  OneToMany,
} from "typeorm";
import type { Order } from "./Order";
import type { Cart } from "./Cart";

@Entity()
export class User {
@PrimaryGeneratedColumn("uuid")
id!: string;

  @Column({ nullable: false })
  name!: string;

  @Column({ unique: true, nullable: false })
  email!: string;

  @Column({ nullable: false })
  password!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @OneToMany("Order", "user")
  orders!: Order[];

  @OneToMany("Cart", "user")
  carts!: Cart[];
}
