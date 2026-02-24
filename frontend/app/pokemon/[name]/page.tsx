"use client";

import { pokemonShowApi } from "@/lib/apis/endpoints/pokemons";
import { useApi } from "@/lib/apis/use-api";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import PokemonDetailSkeleton from "@/components/PokemonDetailSkeleton";
import { ArrowLeft } from "lucide-react";

export default function DetailPokemonPage() {
  const params = useParams();
  const router = useRouter();

  const pokemonApi = useApi({
    api: pokemonShowApi,
  });

  useEffect(() => {
    if (params?.name) {
      pokemonApi.process(params.name as string);
    }
  }, [params?.name]);

  const pokemon = pokemonApi.data;

  return (
    <main className="min-h-screen bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="mb-6 flex justify-start">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 shadow transition hover:border-amber-300/50 hover:text-amber-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        </div>

        <div className="mb-10 space-y-3 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-amber-200/80 shadow-lg">
            Pokédex Entry
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight capitalize">
            {params?.name as string}
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Complete profile with sprites, typing, stats, moves, and evolution
            hints.
          </p>
        </div>

        {pokemonApi.isLoading && !pokemon ? (
          <PokemonDetailSkeleton />
        ) : (
          pokemon && (
            <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8">
              <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
                <div
                  className="absolute inset-0 bg-linear-to-br from-amber-300/10 via-transparent to-slate-700/30"
                  aria-hidden
                />
                <div className="relative flex flex-col gap-6">
                  <div className="flex flex-wrap gap-2">
                    {pokemon.types.map((type) => (
                      <span
                        key={type}
                        className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-100 shadow-sm"
                      >
                        {type}
                      </span>
                    ))}
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      { label: "Front", src: pokemon.sprites.front },
                      { label: "Back", src: pokemon.sprites.back },
                      { label: "Shiny", src: pokemon.sprites.shiny },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 flex flex-col items-center gap-3 shadow-inner"
                      >
                        <div className="h-28 w-28 rounded-xl bg-slate-800/60 border border-white/10 flex items-center justify-center">
                          <img
                            src={item.src}
                            alt={`${pokemon.name} ${item.label}`}
                            className="h-20 w-20 object-contain drop-shadow"
                            loading="lazy"
                          />
                        </div>
                        <span className="text-xs uppercase tracking-wide text-slate-200">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow">
                      <p className="text-sm text-slate-300">Height</p>
                      <p className="text-2xl font-semibold text-amber-200">
                        {pokemon.height} cm
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow">
                      <p className="text-sm text-slate-300">Weight</p>
                      <p className="text-2xl font-semibold text-amber-200">
                        {pokemon.weight} kg
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-6">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
                  <h2 className="text-lg font-semibold text-slate-50 mb-3">
                    Moves
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {pokemon.moves.map((move) => (
                      <span
                        key={move}
                        className="rounded-full border border-white/10 bg-slate-900/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-100"
                      >
                        {move}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
                  <h2 className="text-lg font-semibold text-slate-50 mb-3">
                    Evolutions
                  </h2>
                  {pokemon.evolutions.length === 0 ? (
                    <p className="text-sm text-slate-300">No evolution data.</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {pokemon.evolutions.map((evo) => (
                        <span
                          key={evo}
                          className="rounded-full border border-white/10 bg-amber-300/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-100"
                        >
                          {evo}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur text-sm text-slate-300">
                  <div className="flex justify-between">
                    <span>Created</span>
                    <span>{new Date(pokemon.createdAt).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span>Updated</span>
                    <span>{new Date(pokemon.updatedAt).toLocaleString()}</span>
                  </div>
                </div>
              </section>
            </div>
          )
        )}
      </div>
    </main>
  );
}
