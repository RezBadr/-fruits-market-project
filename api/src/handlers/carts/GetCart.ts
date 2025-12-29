import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { Cart } from "../../entities/Cart";

export default async function GetCart(c: Context) {
  try {
    const userData = c.get("user") as { userId: string; email: string };

    const cartRepository = AppDataSource.getRepository(Cart);
    const cart = await cartRepository.findOne({
      where: { user: { id: userData.userId } },
      relations: ["cartItems", "cartItems.product"]
    });

    if (!cart) {
      // Create empty cart if not exists
      const newCart = cartRepository.create({ user: { id: userData.userId } });
      await cartRepository.save(newCart);
      return c.json(
        {
          success: true,
          data: { ...newCart, cartItems: [] }
        },
        200
      );
    }

    return c.json(
      {
        success: true,
        data: cart
      },
      200
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to fetch cart" });
  }
}