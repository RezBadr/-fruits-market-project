import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppDataSource } from "../../database/data-source";
import { Country } from "../../entities/Country";
import { CreateCountryDto } from "../../dtos/countries/CreateCountryDto";

export default async function CreateCountry(c: Context) {
  try {
    const body: CreateCountryDto = await c.req.json();

    const countryRepository = AppDataSource.getRepository(Country);
    const country = countryRepository.create(body);
    await countryRepository.save(country);

    return c.json(
      {
        success: true,
        data: country
      },
      201
    );
  } catch (error) {
    if (error instanceof HTTPException) {
      throw error;
    }
    throw new HTTPException(500, { message: "Failed to create country" });
  }
}