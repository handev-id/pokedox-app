import { Schema, model, Document } from "mongoose";

export interface PokemonDocument extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const PokemonSchema = new Schema<PokemonDocument>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    height: {
      type: Number,
      required: true,
    },

    weight: {
      type: Number,
      required: true,
    },

    sprites: {
      front: { type: String, required: true },
      back: { type: String, required: true },
      shiny: { type: String, required: true },
    },

    types: {
      type: [String],
      required: true,
    },

    moves: {
      type: [String],
      validate: [(v: string[]) => v.length <= 10, "Max 10 moves"],
    },

    evolutions: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export default model<PokemonDocument>("Pokemon", PokemonSchema);
