import { Hono } from "hono";
import { authMiddleware } from "../middlewares/auth";
import GetAllOrders from "../handlers/orders/GetAllOrders";
import GetOrderById from "../handlers/orders/GetOrderById";
import CreateOrder from "../handlers/orders/CreateOrder";
import UpdateOrderStatus from "../handlers/orders/UpdateOrderStatus";

const ordersRouter = new Hono();

ordersRouter.use("*", authMiddleware);

ordersRouter.get("/", GetAllOrders);
ordersRouter.get("/:id", GetOrderById);
ordersRouter.post("/", CreateOrder);
ordersRouter.patch("/:id/status", UpdateOrderStatus);

export default ordersRouter;