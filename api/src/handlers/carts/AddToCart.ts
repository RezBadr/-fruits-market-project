import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { Cart } from "../../entities/Cart";
import { CartItem } from "../../entities/CartItem";
import { Product } from "../../entities/Product";
import { AddToCartDto } from "../../dtos/carts/AddToCartDto";

export default async function AddToCart(c: Context) {
  try {
    const userData = c.get("user") as { userId: string; email: string };
    const body: AddToCartDto = await c.req.json();

    const cartRepository = AppDataSource.getRepository(Cart);
    const cartItemRepository = AppDataSource.getRepository(CartItem);
    const productRepository = AppDataSource.getRepository(Product);

    // Get or create cart
    let cart = await cartRepository.findOne({
      where: { user: { id: userData.userId } }
    });

    if (!cart) {
      cart = cartRepository.create({ user: { id: userData.userId } });
      await cartRepository.save(cart);
    }

    // Check if product exists
    const product = await productRepository.findOneBy({ id: body.productId });
    if (!product) {
      throw new HTTPException(404, { message: "Product not found" });
    }

    // Check if item already in cart
    let cartItem = await cartItemRepository.findOne({
      where: { cart: { id: cart.id }, product: { id: body.productId } }
    });

    if (cartItem) {
      cartItem.quantity += body.quantity;
    } else {
      cartItem = cartItemRepository.create({
        cart,
        product,
        quantity: body.quantity
      });
    }

    await cartItemRepository.save(cartItem);

    return c.json(
      {
        success: true,
        data: cartItem
      },
      201
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to add to cart" });
  }
}