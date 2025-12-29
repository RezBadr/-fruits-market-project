import type { MiddlewareHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import * as jwt from "jsonwebtoken";

export const authMiddleware: MiddlewareHandler = async (c, next) => {
  const authHeader = c.req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new HTTPException(401, { message: "Unauthorized" });
  }

  const token = authHeader.substring(7);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string; email: string };
    c.set("user", decoded);
    await next();
  } catch (error) {
    throw new HTTPException(401, { message: "Invalid token" });
  }
};