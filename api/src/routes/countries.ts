import { Hono } from "hono";
import GetAllCountries from "../handlers/countries/GetAllCountries";
import GetCountryById from "../handlers/countries/GetCountryById";
import CreateCountry from "../handlers/countries/CreateCountry";

const router = new Hono();

router.get("/", GetAllCountries);
router.get("/:id", GetCountryById);
router.post("/", CreateCountry);

export default router;