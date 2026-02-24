import { Router } from "express";
import { pokemonIndex, pokemonShow } from "../controllers/pokemon.controller";

const pokemonRouter = Router();

pokemonRouter.get("/", pokemonIndex);
pokemonRouter.get("/:name", pokemonShow);

export default pokemonRouter;
