import { useState } from "react";
import { RECIPES } from "../data/recipes";

const FILTER_TABS = ["All", "Breakfast", "Lunch", "Dinner"];

export default function SwapModal({ onSelect, onClose }) {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All"
    ? RECIPES
    : RECIPES.filter((r) => r.category === filter);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative bg-navy-light w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl max-h-[85vh] flex flex-col border border-slate-700/50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-slate-700/50">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Swap Meal</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-700/50 text-slate-400 hover:text-white transition-colors cursor-pointer border-none"
            >
              ✕
            </button>
          </div>
          <div className="flex gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer border-none ${
                  filter === tab
                    ? "bg-teal text-navy"
                    : "bg-slate-700/60 text-slate-300 hover:bg-slate-600/60"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto flex-1 p-4 space-y-2">
          {filtered.map((recipe) => (
            <button
              key={recipe.id}
              onClick={() => onSelect(recipe.id)}
              className="w-full text-left p-4 rounded-xl bg-surface hover:bg-surface-hover border border-slate-700/30 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] uppercase tracking-wider text-teal font-semibold">
                      {recipe.category}
                    </span>
                    {recipe.upf && (
                      <span className="text-[10px] bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full">
                        UPF
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-white group-hover:text-teal transition-colors">
                    {recipe.name}
                  </p>
                  <div className="flex gap-3 mt-1.5 text-xs text-slate-400">
                    <span>{recipe.calories} kcal</span>
                    <span>{recipe.protein}g protein</span>
                    <span>{recipe.fibre}g fibre</span>
                  </div>
                </div>
                <span className="text-xs text-teal opacity-0 group-hover:opacity-100 transition-opacity font-medium mt-1">
                  Select →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
