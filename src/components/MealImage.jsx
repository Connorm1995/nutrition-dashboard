/**
 * Generates an attractive gradient placeholder for each meal.
 * Replace with real food photography by adding an `image` URL to each recipe.
 */

const MEAL_VISUALS = {
  b1: { emoji: "\ud83c\udf53", gradient: "from-pink-600/40 to-purple-700/40" },
  b2: { emoji: "\ud83c\udf6a", gradient: "from-amber-600/40 to-orange-700/40" },
  b3: { emoji: "\ud83c\udf73", gradient: "from-yellow-500/40 to-amber-600/40" },
  b4: { emoji: "\ud83e\udd63", gradient: "from-orange-500/40 to-red-600/40" },
  b5: { emoji: "\ud83c\udf70", gradient: "from-rose-500/40 to-pink-600/40" },
  b6: { emoji: "\ud83e\uddc1", gradient: "from-red-500/40 to-orange-600/40" },
  l1: { emoji: "\ud83e\udd6a", gradient: "from-green-600/40 to-emerald-700/40" },
  l2: { emoji: "\ud83c\udf2f", gradient: "from-lime-600/40 to-green-700/40" },
  l3: { emoji: "\ud83e\uddc0", gradient: "from-yellow-600/40 to-amber-700/40" },
  l4: { emoji: "\ud83c\udf5b", gradient: "from-orange-600/40 to-red-700/40" },
  l5: { emoji: "\ud83c\udf5d", gradient: "from-emerald-600/40 to-teal-700/40" },
  l6: { emoji: "\ud83e\udd57", gradient: "from-green-500/40 to-lime-600/40" },
  d1: { emoji: "\ud83c\udf57", gradient: "from-amber-500/40 to-orange-600/40" },
  d2: { emoji: "\ud83c\udf5b", gradient: "from-yellow-600/40 to-orange-700/40" },
  d3: { emoji: "\ud83c\udf5d", gradient: "from-teal-500/40 to-cyan-600/40" },
  d4: { emoji: "\ud83c\udf5d", gradient: "from-red-600/40 to-rose-700/40" },
  d5: { emoji: "\ud83e\udd69", gradient: "from-sky-600/40 to-blue-700/40" },
  d6: { emoji: "\ud83d\udc1f", gradient: "from-cyan-500/40 to-teal-600/40" },
};

const DEFAULT_VISUAL = { emoji: "\ud83c\udf7d\ufe0f", gradient: "from-slate-600/40 to-slate-700/40" };

export default function MealImage({ recipeId, image, size = "sm", className = "" }) {
  // If a real image URL is provided, use it
  if (image) {
    return (
      <div className={`rounded-xl overflow-hidden flex-shrink-0 ${
        size === "lg" ? "w-full h-48" : "w-16 h-16 sm:w-20 sm:h-20"
      } ${className}`}>
        <img
          src={`${import.meta.env.BASE_URL}${image.replace(/^\//, '')}`}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  // Otherwise show a gradient placeholder with emoji
  const visual = MEAL_VISUALS[recipeId] || DEFAULT_VISUAL;

  return (
    <div className={`rounded-xl flex-shrink-0 bg-gradient-to-br ${visual.gradient} flex items-center justify-center ${
      size === "lg" ? "w-full h-48" : "w-16 h-16 sm:w-20 sm:h-20"
    } ${className}`}>
      <span className={size === "lg" ? "text-5xl" : "text-2xl sm:text-3xl"}>
        {visual.emoji}
      </span>
    </div>
  );
}
