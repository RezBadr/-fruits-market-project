import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import * as bcrypt from "bcryptjs";
import { AppDataSource } from "../../database/data-source";
import { User } from "../../entities/User";
import { CreateUserDto } from "../../dtos/users/CreateUserDto";

export default async function SignUp(c: Context) {
  try {
    const body: CreateUserDto = await c.req.json();

    // Hash the password
    const hashedPassword = await bcrypt.hash(body.password, 10);

    const userRepository = AppDataSource.getRepository(User);
    const user = userRepository.create({
      ...body,
      password: hashedPassword,
    });
    await userRepository.save(user);

    // Remove password from response
    const { password, ...userWithoutPassword } = user;

    return c.json(
      {
        success: true,
        data: userWithoutPassword
      },
      201
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to create user" });
  }
}