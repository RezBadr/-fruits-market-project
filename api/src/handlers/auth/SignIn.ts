import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import * as jwt from "jsonwebtoken";
import * as bcrypt from "bcryptjs";
import { AppDataSource } from "../../database/data-source";
import { User } from "../../entities/User";
import { LoginDto } from "../../dtos/users/LoginDto";


export default async function SignIn(c: Context) {
  try {
    const body: LoginDto = await c.req.json();

    const userRepository = AppDataSource.getRepository(User);
    const user = await userRepository.findOneBy({ email: body.email });

    if (!user) {
      throw new HTTPException(401, { message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(body.password, user.password);
    if (!isPasswordValid) {
      throw new HTTPException(401, { message: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    );

    // Remove password from response
    const { password, ...userWithoutPassword } = user;

    return c.json(
      {
        success: true,
        data: {
          user: userWithoutPassword,
          token
        }
      },
      200
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to sign in" });
  }
}