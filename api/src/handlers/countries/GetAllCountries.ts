import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { Country } from "../../entities/Country";

export default async function GetAllCountries(c: Context) {
  try {
    const countryRepository = AppDataSource.getRepository(Country);
    const countries = await countryRepository.find({
      order: { name: "ASC" }
    });

    return c.json(
      {
        success: true,
        data: countries
      },
      200
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to fetch countries" });
  }
}