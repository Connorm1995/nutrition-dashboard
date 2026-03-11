import { RECIPES } from "../data/recipes";
import MealImage from "./MealImage";

export default function MealSlot({
  slot,
  isOnTheRoad,
  onSwap,
  onAdjust,
  onRemove,
  onRecipeClick,
}) {
  const recipe = RECIPES.find((r) => r.id === slot.recipeId);
  if (!recipe) return null;

  const portion = slot.portion;
  const cal = Math.round(recipe.calories * portion);
  const pro = Math.round(recipe.protein * portion);
  const fib = Math.round(recipe.fibre * portion);

  return (
    <div className="bg-surface rounded-xl p-4 sm:p-5 border border-slate-700/50 transition-all duration-200 hover:border-slate-600/50">
      <div className="flex items-start gap-4 mb-3">
        <MealImage recipeId={recipe.id} image={recipe.image} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] uppercase tracking-wider text-teal font-semibold">
              {slot.label}
            </span>
            {isOnTheRoad && (
              <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full font-medium">
                Grab & Go
              </span>
            )}
            {recipe.upf && (
              <span className="text-[10px] bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full font-medium">
                UPF
              </span>
            )}
            {portion !== 1 && (
              <span className="text-[10px] bg-slate-600/50 text-slate-300 px-2 py-0.5 rounded-full">
                {Math.round(portion * 100)}%
              </span>
            )}
          </div>
          <button
            onClick={() => onRecipeClick({ recipe, portion })}
            className="text-left mt-1 text-white font-semibold text-base sm:text-lg hover:text-teal transition-colors cursor-pointer bg-transparent border-none p-0"
          >
            {recipe.name}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-slate-400 mb-3">
        <span className="tabular-nums">{cal} kcal</span>
        <span className="text-slate-600">|</span>
        <span className="tabular-nums">{pro}g protein</span>
        <span className="text-slate-600">|</span>
        <span className="tabular-nums">{fib}g fibre</span>
      </div>

      <p className="text-sm text-slate-400 italic mb-4 leading-relaxed">
        {recipe.coachNote}
      </p>

      <div className="flex gap-2">
        <button
          onClick={() => onSwap(slot.slotId)}
          className="px-3 py-1.5 text-xs font-medium bg-slate-700/60 text-slate-300 rounded-lg hover:bg-slate-600/60 transition-colors cursor-pointer border-none"
        >
          Swap
        </button>
        <button
          onClick={() => onAdjust(slot.slotId)}
          className="px-3 py-1.5 text-xs font-medium bg-slate-700/60 text-slate-300 rounded-lg hover:bg-slate-600/60 transition-colors cursor-pointer border-none"
        >
          Adjust Portion
        </button>
        <button
          onClick={() => onRemove(slot.slotId)}
          className="px-3 py-1.5 text-xs font-medium bg-slate-700/60 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors cursor-pointer border-none"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
