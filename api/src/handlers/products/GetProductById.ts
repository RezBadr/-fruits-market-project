import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { Product } from "../../entities/Product";

export default async function GetProductById(c: Context) {
  try {
    const productId = parseInt(c.req.param("id"));
    const productRepository = AppDataSource.getRepository(Product);
    const product = await productRepository.findOneBy({ id: productId });

    return c.json(
      {
        success: true,
        data: product
      },
      200
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to fetch product " });
  }
}
