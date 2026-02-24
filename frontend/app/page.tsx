"use client";

import { pokemonsIndexApi } from "@/lib/apis/endpoints/pokemons";
import { useApi } from "@/lib/apis/use-api";
import { useRouter } from "next/navigation";
import { useState, useCallback } from "react";
import { PokemonModel } from "@/lib/apis/models/pokemon";
import InfiniteScroll from "../components/InfiniteScroll";
import PokemonCard from "@/components/PokemonCard";
import SkeletonCard from "@/components/SkeletonCard";
import { Search } from "lucide-react";

const PAGE_SIZE = 8;

export default function Home() {
  const [pokemons, setPokemons] = useState<PokemonModel[]>([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [currentSearch, setCurrentSearch] = useState<string | undefined>();

  const router = useRouter();

  const pokemonsApi = useApi({
    api: pokemonsIndexApi,
    onSuccess: (data, params) => {
      if (data) {
        if (params?.search !== currentSearch) {
          setPokemons(data);
          setOffset(data.length);
          setCurrentSearch(params?.search);
        } else {
          setPokemons((prev) => [...prev, ...data]);
          setOffset((prev) => prev + data.length);
        }
        setHasMore(data.length === PAGE_SIZE);
      }
    },
  });

  const fetchPokemons = useCallback(
    (search?: string) => {
      const isNewSearch = search !== currentSearch;
      const fetchOffset = isNewSearch ? 0 : offset;
      pokemonsApi.process({ limit: PAGE_SIZE, offset: fetchOffset, search });
    },
    [currentSearch, offset, pokemonsApi],
  );

  return (
    <main className="min-h-screen bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center space-y-3 mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-amber-200/80 shadow-lg">
            Live Pokédex
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Discover and track your favorite{" "}
            <span className="text-amber-300">Pokémon</span>
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Browse the latest creatures, keep scrolling to load more, or search
            by name to jump right to a favorite.
          </p>
        </div>

        <div className="relative max-w-2xl mx-auto mb-10">
          <div
            className="absolute inset-0 rounded-2xl bg-amber-300/10 blur-2xl"
            aria-hidden
          />
          <div className="relative flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-2xl backdrop-blur">
            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-amber-300/20 text-amber-200 font-semibold">
              <Search />
            </div>
            <input
              type="text"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  fetchPokemons(e.currentTarget.value);
                }
              }}
              placeholder="Press Enter to search by name"
              className="w-full bg-transparent text-slate-50 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
        </div>

        <InfiniteScroll
          loadMore={() => fetchPokemons(currentSearch)}
          hasMore={hasMore}
          loading={pokemonsApi.isLoading}
        >
          {pokemons.length === 0 && !pokemonsApi.isLoading ? (
            <div className="text-center text-slate-300 py-12 rounded-2xl border border-dashed border-white/10 bg-white/5">
              No Pokémon found. Try another search.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pokemons.map((poke, i) => (
                <PokemonCard
                  key={i}
                  name={poke.name}
                  sprites={poke.sprites}
                  types={poke.types}
                  onClick={() => router.push(`/pokemon/${poke.name}`)}
                />
              ))}
              {pokemonsApi.isLoading &&
                Array.from({ length: PAGE_SIZE }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
            </div>
          )}
        </InfiniteScroll>
      </div>
    </main>
  );
}
