import { NextFunction, Request, Response } from "express";
import { getByName, getList } from "../services/pokemon.service";

export async function pokemonIndex(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const limit = Number(req.query.limit) || 8;
    const offset = Number(req.query.offset) || 0;
    const search = (req.query.search as string) || "";

    const pokemons = await getList({ limit, offset, search });

    res.status(200).json(pokemons);
  } catch (error) {
    next(error);
  }
}

export async function pokemonShow(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const name = req.params.name;
    const pokemon = await getByName(name);

    if (pokemon) {
      res.status(200).json(pokemon);
    } else {
      res.status(404).json({
        message: `Pokemon not found`,
      });
    }
  } catch (error) {
    next(error);
  }
}
