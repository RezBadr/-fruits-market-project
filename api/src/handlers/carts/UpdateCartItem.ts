import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { CartItem } from "../../entities/CartItem";
import { Cart } from "../../entities/Cart";
import { UpdateCartItemDto } from "../../dtos/carts/UpdateCartItemDto";

export default async function UpdateCartItem(c: Context) {
  try {
    const userData = c.get("user") as { userId: string; email: string };
    const itemId = parseInt(c.req.param("itemId"));
    const body: UpdateCartItemDto = await c.req.json();

    const cartRepository = AppDataSource.getRepository(Cart);
    const cart = await cartRepository.findOne({
      where: { user: { id: userData.userId } }
    });

    if (!cart) {
      throw new HTTPException(404, { message: "Cart not found" });
    }

    const cartItemRepository = AppDataSource.getRepository(CartItem);
    const cartItem = await cartItemRepository.findOne({
      where: { id: itemId, cart: { id: cart.id } },
      relations: ["cart", "product"]
    });

    if (!cartItem) {
      throw new HTTPException(404, { message: "Cart item not found" });
    }

    cartItem.quantity = body.quantity;
    await cartItemRepository.save(cartItem);

    return c.json(
      {
        success: true,
        data: cartItem
      },
      200
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to update cart item" });
  }
}