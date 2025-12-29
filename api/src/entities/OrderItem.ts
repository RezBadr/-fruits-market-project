import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
} from "typeorm";
import type { Order } from "./Order";
import type { Product } from "./Product";

@Entity()
export class OrderItem {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int" })
  quantity!: number;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  unitPrice!: number;

  @ManyToOne("Order", "orderItems", {
    onDelete: "CASCADE",
  })
  order!: Order;

  @ManyToOne("Product", "orderItems", {
    eager: true,
  })
  product!: Product;
}
