import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { CartItem } from "../../entities/CartItem";

export default async function ClearCart(c: Context) {
  try {
    const userData = c.get("user") as { userId: string; email: string };

    const cartItemRepository = AppDataSource.getRepository(CartItem);
    await cartItemRepository.delete({ cart: { user: { id: userData.userId } } });

    return c.json(
      {
        success: true,
        message: "Cart cleared"
      },
      200
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to clear cart" });
  }
}