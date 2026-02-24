const SkeletonCard = () => (
  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur flex flex-col items-center animate-pulse">
    <div className="h-24 w-24 rounded-xl bg-slate-800/70 border border-white/10 mb-3" />
    <div className="h-4 w-24 bg-slate-800/70 rounded mb-2" />
    <div className="flex gap-2 w-full justify-center">
      <div className="h-4 w-12 bg-slate-800/70 rounded" />
      <div className="h-4 w-12 bg-slate-800/70 rounded" />
    </div>
  </div>
);

export default SkeletonCard;
