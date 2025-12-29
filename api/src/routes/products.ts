import { Hono } from "hono";
import GetAllProducts from "../handlers/products/GetAllProducts";
import GetProductById from "../handlers/products/GetProductById";
import CreateProduct from "../handlers/products/CreateProduct";
import UpdateProduct from "../handlers/products/UpdateProduct";
import DeleteProduct from "../handlers/products/DeleteProduct";
const router = new Hono();

router.get("/", GetAllProducts);
router.get("/:id", GetProductById);
router.post("/", CreateProduct);
router.put("/:id", UpdateProduct);
router.delete("/:id", DeleteProduct);

export default router;