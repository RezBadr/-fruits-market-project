import { Entity, PrimaryGeneratedColumn, CreateDateColumn, OneToMany, ManyToOne, Relation } from "typeorm";
import type { CartItem } from "./CartItem";
import type { User } from "./User";

@Entity()
export class Cart {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToMany("CartItem", "cart")
  cartItems!: CartItem[];

  @ManyToOne("User", "carts")
  user!: User;

  @CreateDateColumn()
  createdAt!: Date;
}
