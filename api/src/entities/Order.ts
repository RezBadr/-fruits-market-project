import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  OneToMany,
  ManyToOne,
} from "typeorm";
import { OrderStatus } from "../enums/OrderStatus";
import type { OrderItem } from "./OrderItem";
import type { User } from "./User";
@Entity()
export class Order {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({
    type: "enum",
    enum: OrderStatus,
    default: OrderStatus.PENDING,
  })
  status!: OrderStatus;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  totalAmount!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @OneToMany("OrderItem", "order", {
    cascade: true,
  })
  orderItems!: OrderItem[];

  @ManyToOne("User", "orders", {
    nullable: false,
  })
  user!: User;
}
