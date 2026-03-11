import { DAY_MODES } from "../data/recipes";

export default function DayModeSelector({ activeMode, onModeChange }) {
  return (
    <div className="px-4 sm:px-6 lg:px-8 pb-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
          {DAY_MODES.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onModeChange(mode.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeMode === mode.id
                  ? "bg-teal text-navy shadow-lg shadow-teal/20"
                  : "bg-surface text-slate-300 hover:bg-surface-hover border border-slate-700/50"
              }`}
            >
              <span>{mode.emoji}</span>
              <span>{mode.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
