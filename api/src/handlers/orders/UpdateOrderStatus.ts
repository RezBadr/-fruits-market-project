import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { Order } from "../../entities/Order";
import { OrderStatus } from "../../enums/OrderStatus";

export default async function UpdateOrderStatus(c: Context) {
  try {
    const userData = c.get("user") as { userId: string; email: string };
    const orderId = c.req.param("id");
    const { status } = await c.req.json();

    if (!Object.values(OrderStatus).includes(status)) {
      throw new HTTPException(400, { message: "Invalid order status" });
    }

    const orderRepository = AppDataSource.getRepository(Order);
    const order = await orderRepository.findOne({
      where: { id: orderId, user: { id: userData.userId } }
    });

    if (!order) {
      throw new HTTPException(404, { message: "Order not found" });
    }

    order.status = status;
    await orderRepository.save(order);

    return c.json(
      {
        success: true,
        data: order
      },
      200
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to update order status" });
  }
}
