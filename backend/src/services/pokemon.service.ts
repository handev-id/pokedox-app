import Pokemon from "../models/pokemon.model";
import { Filter, ListParams } from "../types/pokemon-service.type";
import pokeApi from "./pkeapi.client";

export async function getList({ limit, offset, search }: ListParams) {
  const query: Filter = {};

  if (search) {
    query.name = { $regex: search, $options: "i" };
  }

  if (search) {
    const searchingResults = await Pokemon.find(query)
      .sort({ createdAt: 1 })
      .skip(offset)
      .limit(limit);

    return searchingResults;
  }

  const savedPokemons = await Pokemon.find()
    .sort({ createdAt: 1 })
    .skip(offset)
    .limit(limit);

  if (savedPokemons.length === limit) {
    return savedPokemons;
  }

  const { data } = await pokeApi.get("/pokemon", {
    params: { limit, offset },
  });

  const pokemons = await Promise.all(
    data.results.map(async (item: any) => {
      const detailRes = await pokeApi.get(item.url);
      return mapPokemon(detailRes.data);
    }),
  );

  await Pokemon.insertMany(pokemons, { ordered: false }).catch(() => {});

  return pokemons;
}

export async function getByName(name: string) {
  const savedPokemon = await Pokemon.findOne({ name });
  if (savedPokemon) return savedPokemon;

  try {
    const { data } = await pokeApi.get(`/pokemon/${name}`);
    const pokemon = mapPokemon(data);

    await Pokemon.create(pokemon);

    return pokemon;
  } catch (error) {
    return null;
  }
}

function mapPokemon(data: any) {
  return {
    name: data.name,
    height: data.height,
    weight: data.weight,
    sprites: {
      front: data.sprites.front_default,
      back: data.sprites.back_default,
      shiny: data.sprites.front_shiny,
    },
    types: data.types.map((t: any) => t.type.name),
    moves: data.moves.slice(0, 10).map((m: any) => m.move.name),
    evolutions: [],
  };
}
