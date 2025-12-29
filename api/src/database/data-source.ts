import "reflect-metadata";
import { DataSource } from "typeorm";
import { Product } from "../entities/Product";
import { Cart } from "../entities/Cart";
import { CartItem } from "../entities/CartItem";
import { Country } from "../entities/Country";
import { Order } from "../entities/Order";
import { OrderItem } from "../entities/OrderItem";
import { User } from "../entities/User";
import { Continent } from "../enums/Continent";
import { OrderStatus } from "../enums/OrderStatus";
import { Season } from "../enums/Season";
import { Unit } from "../enums/Unit";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST!,
  port: parseInt(process.env.DB_PORT!),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  logging: true,
  entities: [Country, Product, User, Cart, CartItem, Order, OrderItem],
  migrations: [],
  subscribers: []
});

export async function initializeDatabase() {
  try {
    await AppDataSource.initialize();
    console.log("Data Source has been initialized!");
  } catch (error) {
    console.error("Error during Data Source initialization:", error);
    throw error;
  }
}
