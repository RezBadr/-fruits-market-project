import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { Product } from "../../entities/Product";
import { CreateProductDto } from "../../dtos/products/CreateProductDto";

export default async function Create(c: Context) {
  try {
    const body: CreateProductDto = await c.req.json();

    const productRepository = AppDataSource.getRepository(Product);
    const product = productRepository.create(body);
    await productRepository.save(product);

    return c.json(
      {
        success: true,
        data: product
      },
      201
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to create product" });
  }
}