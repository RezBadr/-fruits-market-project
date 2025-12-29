import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { Country } from "../../entities/Country";

export default async function GetCountryById(c: Context) {
  try {
    const countryId = parseInt(c.req.param("id"));
    const countryRepository = AppDataSource.getRepository(Country);
    const country = await countryRepository.findOne({
      where: { id: countryId },
      relations: ["products"]
    });

    if (!country) {
      throw new HTTPException(404, { message: "Country not found" });
    }

    return c.json(
      {
        success: true,
        data: country
      },
      200
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to fetch country" });
  }
}