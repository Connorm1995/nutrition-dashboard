import { RECIPES, WEEKLY_PREP_DINNERS } from "../data/recipes";

function buildShoppingList() {
  const dinners = WEEKLY_PREP_DINNERS.map((id) => RECIPES.find((r) => r.id === id)).filter(Boolean);
  const allIngredients = dinners.flatMap((r) => r.ingredients);

  const categories = {
    "Proteins": [],
    "Dairy & Eggs": [],
    "Fruit & Veg": [],
    "Carbs & Staples": [],
    "Extras": [],
  };

  const proteinKeywords = ["chicken", "salmon", "steak mince", "haddock", "tuna"];
  const dairyKeywords = ["cheese", "cream cheese", "yogurt", "yoghurt", "milk", "parmesan", "philadelphia", "coconut milk", "egg"];
  const fruitVegKeywords = ["broccoli", "asparagus", "tomato", "cherry tomato", "onion", "potato", "sweet potato", "spinach", "cabbage", "carrot", "lemon", "apple", "ginger", "garlic"];
  const carbKeywords = ["rice", "pasta", "spaghetti", "oat", "cornflour", "passata"];

  allIngredients.forEach((ing) => {
    const lower = ing.toLowerCase();
    if (proteinKeywords.some((k) => lower.includes(k))) {
      categories["Proteins"].push(ing);
    } else if (dairyKeywords.some((k) => lower.includes(k))) {
      categories["Dairy & Eggs"].push(ing);
    } else if (fruitVegKeywords.some((k) => lower.includes(k))) {
      categories["Fruit & Veg"].push(ing);
    } else if (carbKeywords.some((k) => lower.includes(k))) {
      categories["Carbs & Staples"].push(ing);
    } else {
      categories["Extras"].push(ing);
    }
  });

  return categories;
}

const CATEGORY_EMOJI = {
  "Proteins": "\ud83e\udd69",
  "Dairy & Eggs": "\ud83e\uddc0",
  "Fruit & Veg": "\ud83e\udd66",
  "Carbs & Staples": "\ud83c\udf5a",
  "Extras": "\ud83e\uddc2",
};

export default function WeeklyPrep() {
  const list = buildShoppingList();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Weekly Prep</h2>
          <p className="text-sm text-slate-400 mt-1">
            Shopping list based on 5 Standard-day dinners
          </p>
        </div>
        <button className="px-4 py-2 text-sm font-medium bg-teal text-navy rounded-xl hover:bg-teal-dark transition-colors cursor-pointer border-none">
          Export List
        </button>
      </div>

      <div className="mb-6">
        <h3 className="text-xs text-slate-400 uppercase tracking-wider mb-3">Dinners Included</h3>
        <div className="flex flex-wrap gap-2">
          {WEEKLY_PREP_DINNERS.map((id) => {
            const r = RECIPES.find((rec) => rec.id === id);
            return r ? (
              <span key={id} className="text-xs bg-surface border border-slate-700/50 px-3 py-1.5 rounded-lg text-slate-300">
                {r.name}
              </span>
            ) : null;
          })}
        </div>
      </div>

      <div className="space-y-4">
        {Object.entries(list).map(([category, items]) => (
          items.length > 0 && (
            <div key={category} className="bg-surface rounded-xl p-5 border border-slate-700/50">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-3">
                <span>{CATEGORY_EMOJI[category]}</span>
                {category}
              </h3>
              <ul className="space-y-2">
                {items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="w-4 h-4 rounded border border-slate-600 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )
        ))}
      </div>
    </div>
  );
}
