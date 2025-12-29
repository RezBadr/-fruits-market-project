import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { Product } from "../../entities/Product";

export default async function Delete(c: Context) {
  try {
    const productId = parseInt(c.req.param("id"));
    const productRepository = AppDataSource.getRepository(Product);
    const product = await productRepository.findOneBy({ id: productId });
    if (!product) {
      throw new HTTPException(404, { message: "Product not found" });
    }
    await productRepository.remove(product);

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
    throw new HTTPException(500, { message: "Failed to delete product" });
  }
}
