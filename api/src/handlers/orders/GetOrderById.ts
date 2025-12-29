import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { Order } from "../../entities/Order";

export default async function GetOrderById(c: Context) {
  try {
    const userData = c.get("user") as { userId: string; email: string };
    const orderId = c.req.param("id");

    const orderRepository = AppDataSource.getRepository(Order);
    const order = await orderRepository.findOne({
      where: { id: orderId, user: { id: userData.userId } },
      relations: ["orderItems", "orderItems.product"]
    });

    if (!order) {
      throw new HTTPException(404, { message: "Order not found" });
    }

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
    throw new HTTPException(500, { message: "Failed to fetch order" });
  }
}