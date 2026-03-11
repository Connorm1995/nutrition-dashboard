/**
 * Parses an ingredient string like "Eggs - 4 large" or "Greek Yogurt 0% fat - 350g"
 * and scales the quantity by a portion multiplier with smart rounding.
 *
 * Rounding rules:
 * - Whole items (eggs, slices, biscuits, muffins, pieces, apples, etc.): nearest whole, min 1
 * - Grams: nearest 5g (under 100g), nearest 10g (100g-500g), nearest 25g (500g+)
 * - ml: nearest 25ml
 * - tbsp/tsp: nearest 0.5
 * - Scoops: nearest 0.5
 * - Fractions of a whole (0.25 onion, 0.25 can): nearest 0.25
 */

// Units that must stay as whole numbers
const WHOLE_UNITS = new Set([
  "large", "whole", "small", "medium", "slices", "slice",
  "biscuits", "biscuit", "muffins", "muffin", "pieces", "piece",
  "caps", "cap", "handfuls", "handful", "cloves", "clove",
]);

// Items that are inherently whole even without a unit keyword
const WHOLE_ITEMS = [
  "egg", "apple", "weetabix", "wrap", "tortilla", "bread",
  "pepper", "onion", "carrot", "potato",
];

/**
 * Smart-round a number based on its unit/context
 */
function smartRound(value, unit, ingredientName) {
  const lowerUnit = (unit || "").toLowerCase();
  const lowerName = ingredientName.toLowerCase();

  // Whole items by unit name
  if (WHOLE_UNITS.has(lowerUnit)) {
    return Math.max(1, Math.round(value));
  }

  // Whole items by ingredient name (when unit is just a number, e.g. "Eggs - 4")
  if (WHOLE_ITEMS.some((item) => lowerName.includes(item)) && !lowerUnit) {
    return Math.max(1, Math.round(value));
  }

  // Grams
  if (lowerUnit === "g") {
    if (value < 100) return Math.max(5, Math.round(value / 5) * 5);
    if (value < 500) return Math.max(10, Math.round(value / 10) * 10);
    return Math.max(25, Math.round(value / 25) * 25);
  }

  // Millilitres
  if (lowerUnit === "ml") {
    return Math.max(25, Math.round(value / 25) * 25);
  }

  // Tablespoons
  if (lowerUnit === "tbsp") {
    return Math.max(0.5, Math.round(value * 2) / 2);
  }

  // Teaspoons
  if (lowerUnit === "tsp") {
    return Math.max(0.5, Math.round(value * 2) / 2);
  }

  // Scoops
  if (lowerUnit === "scoop" || lowerUnit === "scoops") {
    return Math.max(0.5, Math.round(value * 2) / 2);
  }

  // Fractions of a container (can, packet) - round to nearest 0.25
  if (lowerUnit === "can" || lowerUnit === "packet" || lowerUnit === "pot") {
    return Math.max(0.25, Math.round(value * 4) / 4);
  }

  // Cup - round to nearest 0.25
  if (lowerUnit === "cup" || lowerUnit === "cups") {
    return Math.max(0.25, Math.round(value * 4) / 4);
  }

  // Default: round to nearest 0.5
  return Math.max(0.5, Math.round(value * 2) / 2);
}

/**
 * Format a number for display - drop unnecessary decimals
 */
function formatQty(num) {
  if (Number.isInteger(num)) return num.toString();
  return parseFloat(num.toFixed(2)).toString();
}

/**
 * Parse and scale a single ingredient string.
 *
 * Handles formats:
 *   "Greek Yogurt 0% fat - 350g"
 *   "Eggs - 4 large"
 *   "Peanut Butter - 1 tbsp"
 *   "Onion - 0.25"
 *   "Light milk - 50ml"
 *   "Bacon medallions - 2, chopped"
 *   "Chicken breast (cooked) - 100g"
 */
export function scaleIngredient(ingredientStr, portion) {
  if (portion === 1) return ingredientStr;

  // Split on " -" (dash with space before) which is the consistent separator
  const dashIndex = ingredientStr.indexOf(" -");
  if (dashIndex === -1) return ingredientStr; // Can't parse, return as-is

  const name = ingredientStr.substring(0, dashIndex);
  let rest = ingredientStr.substring(dashIndex + 2).trim(); // after " -"

  // Check for trailing descriptors after comma: "2, chopped" -> "2" + ", chopped"
  let suffix = "";
  const commaMatch = rest.match(/^([\d.]+\s*\w*)(,.*)$/);
  if (commaMatch) {
    rest = commaMatch[1].trim();
    suffix = commaMatch[2];
  }

  // Try to extract number and unit from the rest
  // Patterns: "350g", "4 large", "1 tbsp", "0.25", "0.5 scoop", "100g (half packet)"
  const match = rest.match(/^([\d.]+)\s*([a-zA-Z%]*)\s*(.*)$/);
  if (!match) return ingredientStr; // Can't parse number

  const originalQty = parseFloat(match[1]);
  const unit = match[2] || "";
  const extra = match[3] || ""; // e.g. "(half packet)", "raw", "(per serving)"

  if (isNaN(originalQty)) return ingredientStr;

  const scaledQty = originalQty * portion;
  const roundedQty = smartRound(scaledQty, unit, name);
  const displayQty = formatQty(roundedQty);

  // Reconstruct
  const unitPart = unit ? unit : "";
  const space = unit && !unit.match(/^[g]$/) ? " " : "";
  const extraPart = extra ? ` ${extra}` : "";

  return `${name} - ${displayQty}${space}${unitPart}${extraPart}${suffix}`;
}

/**
 * Scale all ingredients in a recipe
 */
export function scaleIngredients(ingredients, portion) {
  return ingredients.map((ing) => scaleIngredient(ing, portion));
}
