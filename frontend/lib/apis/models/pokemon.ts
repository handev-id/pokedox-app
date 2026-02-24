export type PokemonModel = {
  name: string;
  height: number;
  weight: number;
  sprites: {
    front: string;
    back: string;
    shiny: string;
  };
  types: string[];
  moves: string[];
  evolutions: string[];
  createdAt: string;
  updatedAt: string;
};
