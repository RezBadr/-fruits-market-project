import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { Order } from "../../entities/Order";
import { OrderItem } from "../../entities/OrderItem";
import { Cart } from "../../entities/Cart";
import { CartItem } from "../../entities/CartItem";
import { OrderStatus } from "../../enums/OrderStatus";

export default async function CreateOrder(c: Context) {
  try {
    const userData = c.get("user") as { userId: string; email: string };

    const cartRepository = AppDataSource.getRepository(Cart);
    const cart = await cartRepository.findOne({
      where: { user: { id: userData.userId } },
      relations: ["cartItems", "cartItems.product"]
    });

    if (!cart || cart.cartItems.length === 0) {
      throw new HTTPException(400, { message: "Cart is empty" });
    }

    // Calculate total
    const total = cart.cartItems.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity);
    }, 0);

    // Create order
    const orderRepository = AppDataSource.getRepository(Order);
    const orderItemRepository = AppDataSource.getRepository(OrderItem);

    const order = orderRepository.create({
      user: { id: userData.userId },
      status: OrderStatus.PENDING,
      totalAmount: total
    });

    const savedOrder = await orderRepository.save(order);

    // Create order items
    const orderItems = cart.cartItems.map(cartItem => {
      return orderItemRepository.create({
        order: { id: savedOrder.id },
        product: { id: cartItem.product.id },
        quantity: cartItem.quantity,
        unitPrice: cartItem.product.price
      });
    });

    await orderItemRepository.save(orderItems);

    // Clear cart
    const cartItemRepository = AppDataSource.getRepository(CartItem);
    await cartItemRepository.delete({ cart: { id: cart.id } });

    // Fetch the complete order with relations
    const completeOrder = await orderRepository.findOne({
      where: { id: savedOrder.id },
      relations: ["orderItems", "orderItems.product"]
    });

    return c.json(
      {
        success: true,
        data: completeOrder
      },
      201
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to create order" });
  }
}
