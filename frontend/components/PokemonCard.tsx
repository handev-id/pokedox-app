import React from "react";

interface PokemonCardProps {
  name: string;
  sprites: {
    front: string;
    back: string;
    shiny: string;
  };
  types: string[];
  onClick?: () => void;
}

const PokemonCard: React.FC<PokemonCardProps> = ({
  name,
  sprites,
  types,
  onClick,
}) => {
  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur flex flex-col items-center cursor-pointer transition duration-200 hover:-translate-y-1 hover:border-amber-300/50"
      onClick={onClick}
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-amber-300/10 via-transparent to-slate-700/30 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-900/70 to-transparent pointer-events-none"
        aria-hidden
      />

      <div className="relative flex w-full items-center justify-center">
        <div className="h-24 w-24 rounded-xl bg-slate-900/40 border border-white/10 shadow-inner flex items-center justify-center">
          <img
            src={sprites.front}
            alt={name}
            className="w-20 h-20 object-contain drop-shadow-md"
            loading="lazy"
          />
        </div>
      </div>

      <h2 className="relative mt-4 text-lg font-semibold capitalize text-slate-50 tracking-tight">
        {name}
      </h2>

      <div className="relative mt-2 flex gap-2 flex-wrap justify-center">
        {types.map((type) => (
          <span
            key={type}
            className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-100 shadow-sm"
          >
            {type}
          </span>
        ))}
      </div>
    </div>
  );
};

export default PokemonCard;
