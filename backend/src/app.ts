import express, { Application } from "express";
import cors from "cors";
import { errorHandler } from "./middleware/errorHandler";
import { notFound } from "./middleware/notFound";
import pokemonRouter from "./routes/pokemon.route";

const app: Application = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/pokemons", pokemonRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
