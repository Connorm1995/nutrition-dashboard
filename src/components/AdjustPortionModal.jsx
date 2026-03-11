import { useState } from "react";
import { RECIPES } from "../data/recipes";
import { scaleIngredients } from "../utils/scaleIngredient";

const SNAP_POINTS = [0.5, 0.75, 1, 1.25, 1.5];
const SNAP_LABELS = { 0.5: "Half", 0.75: "Small", 1: "Standard", 1.25: "Large", 1.5: "Extra Large" };

export default function AdjustPortionModal({ slot, onConfirm, onClose }) {
  const recipe = RECIPES.find((r) => r.id === slot.recipeId);
  const [portion, setPortion] = useState(slot.portion);

  if (!recipe) return null;

  const cal = Math.round(recipe.calories * portion);
  const pro = Math.round(recipe.protein * portion);
  const fib = Math.round(recipe.fibre * portion);
  const scaledIngredients = scaleIngredients(recipe.ingredients, portion);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative bg-navy-light w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl border border-slate-700/50 shadow-2xl p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-white">Adjust Portion</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-700/50 text-slate-400 hover:text-white transition-colors cursor-pointer border-none"
          >
            ✕
          </button>
        </div>

        <p className="text-sm text-slate-400 mb-1">{recipe.name}</p>

        {/* Snap point buttons */}
        <div className="flex gap-2 my-5">
          {SNAP_POINTS.map((sp) => (
            <button
              key={sp}
              onClick={() => setPortion(sp)}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer border-none ${
                portion === sp
                  ? "bg-teal text-navy"
                  : "bg-slate-700/60 text-slate-300 hover:bg-slate-600/60"
              }`}
            >
              <span className="block text-sm font-bold">{Math.round(sp * 100)}%</span>
              <span className="block text-[10px] opacity-70">{SNAP_LABELS[sp]}</span>
            </button>
          ))}
        </div>

        {/* Slider for fine-tuning (snaps to 25% increments) */}
        <div className="mb-6">
          <input
            type="range"
            min="0.5"
            max="1.5"
            step="0.25"
            value={portion}
            onChange={(e) => setPortion(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Macros */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-surface rounded-lg p-3 text-center">
            <p className="text-lg font-bold text-white tabular-nums">{cal}</p>
            <p className="text-[10px] text-slate-400 uppercase">kcal</p>
          </div>
          <div className="bg-surface rounded-lg p-3 text-center">
            <p className="text-lg font-bold text-white tabular-nums">{pro}g</p>
            <p className="text-[10px] text-slate-400 uppercase">protein</p>
          </div>
          <div className="bg-surface rounded-lg p-3 text-center">
            <p className="text-lg font-bold text-white tabular-nums">{fib}g</p>
            <p className="text-[10px] text-slate-400 uppercase">fibre</p>
          </div>
        </div>

        {/* Scaled ingredients preview */}
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-teal uppercase tracking-wider mb-2">
            Adjusted Ingredients
          </h3>
          <ul className="space-y-1.5">
            {scaledIngredients.map((ing, i) => {
              const changed = ing !== recipe.ingredients[i];
              return (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${changed ? "bg-teal" : "bg-slate-600"}`} />
                  <span className={changed ? "text-white" : ""}>
                    {ing}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <button
          onClick={() => onConfirm(portion)}
          className="w-full py-3 bg-teal text-navy font-semibold rounded-xl hover:bg-teal-dark transition-colors cursor-pointer border-none text-sm"
        >
          Apply
        </button>
      </div>
    </div>
  );
}
