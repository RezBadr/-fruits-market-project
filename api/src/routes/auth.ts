import {Hono} from "hono";
import SignUp from "../handlers/auth/SignUp";
import SignIn from "../handlers/auth/SignIn";
import Me from "../handlers/auth/Me";
import { authMiddleware } from "../middlewares/auth";

const router = new Hono();

router.post("/signup", SignUp);
router.post("/signin", SignIn);
router.get("/me", authMiddleware, Me);

export default router;