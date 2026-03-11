import { scaleIngredients } from "../utils/scaleIngredient";
import MealImage from "./MealImage";

export default function RecipeModal({ recipe, portion = 1, onClose }) {
  if (!recipe) return null;

  const scaledIngredients = scaleIngredients(recipe.ingredients, portion);
  const cal = Math.round(recipe.calories * portion);
  const pro = Math.round(recipe.protein * portion);
  const fib = Math.round(recipe.fibre * portion);
  const fat = Math.round(recipe.fat * portion);
  const carbs = Math.round(recipe.carbs * portion);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative bg-navy-light w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl max-h-[90vh] overflow-y-auto border border-slate-700/50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <MealImage recipeId={recipe.id} image={recipe.image} size="lg" className="rounded-b-none" />
        <div className="p-6">
          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-teal font-semibold">
                {recipe.category}
              </span>
              <h2 className="text-xl font-bold text-white mt-1">{recipe.name}</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-lg bg-slate-700/50 text-slate-400 hover:text-white transition-colors cursor-pointer border-none"
            >
              ✕
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6 text-sm text-slate-400">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {recipe.prepTime}
            </span>
            {recipe.upf && (
              <span className="text-[10px] bg-red-500/20 text-red-300 px-2 py-0.5 rounded-full font-medium">
                UPF
              </span>
            )}
          </div>

          {/* Portion badge */}
          {portion !== 1 && (
            <div className="mb-4">
              <span className="text-xs bg-teal/20 text-teal px-2.5 py-1 rounded-full font-medium">
                {Math.round(portion * 100)}% portion - ingredients adjusted
              </span>
            </div>
          )}

          {/* Macros */}
          <div className="grid grid-cols-5 gap-2 mb-6">
            {[
              { label: "Calories", value: cal, unit: "" },
              { label: "Protein", value: pro, unit: "g" },
              { label: "Fibre", value: fib, unit: "g" },
              { label: "Fat", value: fat, unit: "g" },
              { label: "Carbs", value: carbs, unit: "g" },
            ].map((m) => (
              <div key={m.label} className="bg-surface rounded-lg p-3 text-center">
                <p className="text-lg font-bold text-white tabular-nums">
                  {m.value}{m.unit}
                </p>
                <p className="text-[9px] text-slate-400 uppercase tracking-wider mt-0.5">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          {/* Ingredients */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-teal uppercase tracking-wider mb-3">
              Ingredients
            </h3>
            <ul className="space-y-2">
              {scaledIngredients.map((ing, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal/60 mt-1.5 flex-shrink-0" />
                  {ing}
                </li>
              ))}
            </ul>
          </div>

          {/* Steps */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-teal uppercase tracking-wider mb-3">
              Method
            </h3>
            <ol className="space-y-3">
              {recipe.steps.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-300">
                  <span className="w-6 h-6 rounded-full bg-teal/20 text-teal text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Coach Note */}
          <div className="bg-surface rounded-xl p-4 mt-6 border border-slate-700/30">
            <p className="text-xs text-teal font-semibold uppercase tracking-wider mb-1">
              Coach Note
            </p>
            <p className="text-sm text-slate-300 italic leading-relaxed">
              {recipe.coachNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
