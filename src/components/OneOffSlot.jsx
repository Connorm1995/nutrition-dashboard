export default function OneOffSlot({ food, onRemove }) {
  return (
    <div className="bg-surface rounded-xl p-4 sm:p-5 border border-slate-700/50">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">
            One-Off
          </span>
          {food.upf && (
            <span className="ml-2 text-[10px] bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full font-medium">
              UPF
            </span>
          )}
          <p className="text-white font-semibold text-base sm:text-lg mt-1">
            {food.name}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4 text-sm text-slate-400 mb-3">
        <span className="tabular-nums">{food.calories} kcal</span>
        <span className="text-slate-600">|</span>
        <span className="tabular-nums">{food.protein}g protein</span>
        <span className="text-slate-600">|</span>
        <span className="tabular-nums">{food.fibre}g fibre</span>
      </div>
      <button
        onClick={onRemove}
        className="px-3 py-1.5 text-xs font-medium bg-slate-700/60 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors cursor-pointer border-none"
      >
        Remove
      </button>
    </div>
  );
}
