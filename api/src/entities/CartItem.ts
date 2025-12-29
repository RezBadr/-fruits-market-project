import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Relation } from "typeorm";
import type { Cart } from "./Cart";
import type { Product } from "./Product";

@Entity()
export class CartItem {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int" })
  quantity!: number;

  @ManyToOne("Cart", "cartItems")
  cart!: Cart;

  @ManyToOne("Product", "cartItems", { eager: true })
  product!: Product;
}
