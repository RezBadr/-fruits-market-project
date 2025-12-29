import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { Order } from "../../entities/Order";

export default async function GetAllOrders(c: Context) {
  try {
    const userData = c.get("user") as { userId: string; email: string };

    const orderRepository = AppDataSource.getRepository(Order);
    const orders = await orderRepository.find({
      where: { user: { id: userData.userId } },
      relations: ["orderItems", "orderItems.product"],
      order: { createdAt: "DESC" }
    });

    return c.json(
      {
        success: true,
        data: orders
      },
      200
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to fetch orders" });
  }
}