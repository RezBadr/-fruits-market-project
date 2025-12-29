import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { Product } from "../../entities/Product";

export default async function GetAllProducts(c: Context) {
  console.log("Handler GetAllProducts called");
  try {
    console.log("Fetching all products...");
    const productRepository = AppDataSource.getRepository(Product);
    const products = await productRepository.find();
    
    console.log(products);
    return c.json(
      {
        success: true,
        data: products
      },
      200
    );
  } catch (error) {
    console.error("Error fetching products:", error);
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to fetch products" });
  }
}
