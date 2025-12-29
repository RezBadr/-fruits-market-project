import { Hono } from "hono";
import GetCart from "../handlers/carts/GetCart";
import AddToCart from "../handlers/carts/AddToCart";
import UpdateCartItem from "../handlers/carts/UpdateCartItem";
import RemoveFromCart from "../handlers/carts/RemoveFromCart";
import ClearCart from "../handlers/carts/ClearCart";
import { authMiddleware } from "../middlewares/auth";

const router = new Hono();

router.use("*", authMiddleware);

router.get("/", GetCart);
router.post("/items", AddToCart);
router.put("/items/:itemId", UpdateCartItem);
router.delete("/items/:itemId", RemoveFromCart);
router.delete("/", ClearCart);

export default router;