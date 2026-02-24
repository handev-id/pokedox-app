import axiosInstance from "../axios";
import { PokemonModel } from "../models/pokemon";

export function pokemonsIndexApi(params: {
  limit?: number;
  offset?: number;
  search?: string;
}): Promise<PokemonModel[]> {
  return axiosInstance.get("/pokemons", { params }).then((res) => res.data);
}

export function pokemonShowApi(name: string): Promise<PokemonModel> {
  return axiosInstance.get(`/pokemons/${name}`).then((res) => res.data);
}
