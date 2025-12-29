import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { User } from "../../entities/User";

export default async function Me(c: Context) {
  try {
    const userData = c.get("user") as { userId: string; email: string };

    const userRepository = AppDataSource.getRepository(User);
    const user = await userRepository.findOneBy({ id: userData.userId });

    if (!user) {
      throw new HTTPException(404, { message: "User not found" });
    }

    // Remove password from response
    const { password, ...userWithoutPassword } = user;

    return c.json(
      {
        success: true,
        data: userWithoutPassword
      },
      200
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to get user" });
  }
}