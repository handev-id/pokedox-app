const PokemonDetailSkeleton = () => (
  <div className="animate-pulse">
    <div className="h-9 w-28 bg-slate-800/70 rounded-full mb-4" />
    <div className="h-10 w-40 mx-auto bg-slate-800/70 rounded-full mb-6" />
    <div className="h-6 w-60 mx-auto bg-slate-800/70 rounded mb-10" />

    <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur">
        <div className="grid sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 flex flex-col items-center gap-3 shadow-inner"
            >
              <div className="h-28 w-28 rounded-xl bg-slate-800/70 border border-white/10" />
              <div className="h-3 w-16 bg-slate-800/70 rounded" />
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow">
            <div className="h-4 w-24 bg-slate-800/70 rounded mb-2" />
            <div className="h-6 w-20 bg-slate-800/70 rounded" />
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow">
            <div className="h-4 w-24 bg-slate-800/70 rounded mb-2" />
            <div className="h-6 w-20 bg-slate-800/70 rounded" />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
          <div className="h-5 w-24 bg-slate-800/70 rounded mb-3" />
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="h-6 w-16 bg-slate-800/70 rounded-full"
              />
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
          <div className="h-5 w-28 bg-slate-800/70 rounded mb-3" />
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-6 w-20 bg-slate-800/70 rounded-full"
              />
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur">
          <div className="h-4 w-full bg-slate-800/70 rounded mb-2" />
          <div className="h-4 w-full bg-slate-800/70 rounded" />
        </div>
      </div>
    </div>
  </div>
);

export default PokemonDetailSkeleton;
