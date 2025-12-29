import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, OneToMany } from "typeorm";
import { Continent } from "../enums/Continent";
import type { Product } from "./Product";

@Entity()
export class Country {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false })
  name!: string;

  @Column({ nullable: false, unique: true })
  code!: string;

  @Column({
    type: 'enum',
    enum: Continent,
    nullable: false,
  })
  continent!: Continent;

  @CreateDateColumn()
  createdAt!: Date;

  @OneToMany("Product", "country")
  products!: Product[];
}
