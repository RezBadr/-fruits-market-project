import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { CartItem } from "../../entities/CartItem";
import { Cart } from "../../entities/Cart";

export default async function RemoveFromCart(c: Context) {
  try {
    const userData = c.get("user") as { userId: string; email: string };
    const itemId = parseInt(c.req.param("itemId"));

    const cartRepository = AppDataSource.getRepository(Cart);
    const cart = await cartRepository.findOne({
      where: { user: { id: userData.userId } }
    });

    if (!cart) {
      throw new HTTPException(404, { message: "Cart not found" });
    }

    const cartItemRepository = AppDataSource.getRepository(CartItem);
    const cartItem = await cartItemRepository.findOne({
      where: { id: itemId, cart: { id: cart.id } }
    });

    if (!cartItem) {
      throw new HTTPException(404, { message: "Cart item not found" });
    }

    await cartItemRepository.remove(cartItem);

    return c.json(
      {
        success: true,
        message: "Item removed from cart"
      },
      200
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to remove from cart" });
  }
}