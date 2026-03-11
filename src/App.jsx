import { useState, useMemo } from "react";
import {
  RECIPES,
  DAY_MODES,
  DEFAULT_MEAL_SLOTS,
  TRAVELLING_GUIDANCE,
  BUSINESS_GUIDANCE,
} from "./data/recipes";
import Header from "./components/Header";
import DayModeSelector from "./components/DayModeSelector";
import MealSlot from "./components/MealSlot";
import OneOffSlot from "./components/OneOffSlot";
import SwapModal from "./components/SwapModal";
import AdjustPortionModal from "./components/AdjustPortionModal";
import RecipeModal from "./components/RecipeModal";
import AddOneOff from "./components/AddOneOff";
import GuidancePanel from "./components/GuidancePanel";
import SupportingContent from "./components/SupportingContent";
import WeeklyPrep from "./components/WeeklyPrep";

export default function App() {
  const [activeTab, setActiveTab] = useState("plan");
  const [activeMode, setActiveMode] = useState("standard");
  const [mealSlots, setMealSlots] = useState(
    DEFAULT_MEAL_SLOTS.map((s) => ({ ...s }))
  );
  const [oneOffs, setOneOffs] = useState([]);
  const [swapSlotId, setSwapSlotId] = useState(null);
  const [adjustSlotId, setAdjustSlotId] = useState(null);
  const [viewRecipe, setViewRecipe] = useState(null); // { recipe, portion }

  const currentModeData = DAY_MODES.find((m) => m.id === activeMode);
  const isGuidanceMode = activeMode === "travelling" || activeMode === "business";
  const isOnTheRoad = activeMode === "ontheroad";

  const targets = {
    calories: currentModeData.calories,
    protein: currentModeData.protein,
    fibre: currentModeData.fibre,
  };

  const totals = useMemo(() => {
    let calories = 0, protein = 0, fibre = 0, upfCount = 0, totalMeals = 0;

    mealSlots.forEach((slot) => {
      const recipe = RECIPES.find((r) => r.id === slot.recipeId);
      if (recipe) {
        calories += recipe.calories * slot.portion;
        protein += recipe.protein * slot.portion;
        fibre += recipe.fibre * slot.portion;
        if (recipe.upf) upfCount++;
        totalMeals++;
      }
    });

    oneOffs.forEach((food) => {
      calories += food.calories;
      protein += food.protein;
      fibre += food.fibre;
      if (food.upf) upfCount++;
      totalMeals++;
    });

    return { calories, protein, fibre, upfCount, totalMeals };
  }, [mealSlots, oneOffs]);

  const handleSwap = (recipeId) => {
    setMealSlots((prev) =>
      prev.map((s) =>
        s.slotId === swapSlotId ? { ...s, recipeId, portion: 1 } : s
      )
    );
    setSwapSlotId(null);
  };

  const handleAdjustConfirm = (newPortion) => {
    setMealSlots((prev) =>
      prev.map((s) =>
        s.slotId === adjustSlotId ? { ...s, portion: newPortion } : s
      )
    );
    setAdjustSlotId(null);
  };

  const handleRemove = (slotId) => {
    setMealSlots((prev) => prev.filter((s) => s.slotId !== slotId));
  };

  const handleAddOneOff = (food) => {
    setOneOffs((prev) => [...prev, { ...food, id: Date.now() }]);
  };

  const handleRemoveOneOff = (id) => {
    setOneOffs((prev) => prev.filter((f) => f.id !== id));
  };

  const adjustSlot = mealSlots.find((s) => s.slotId === adjustSlotId);

  return (
    <div className="min-h-screen pb-12">
      {/* Tab Switcher */}
      <div className="sticky top-0 z-40 bg-navy/95 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 py-2">
            <button
              onClick={() => setActiveTab("plan")}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer border-none ${
                activeTab === "plan"
                  ? "bg-teal/15 text-teal"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Meal Plan
            </button>
            <button
              onClick={() => setActiveTab("prep")}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer border-none ${
                activeTab === "prep"
                  ? "bg-teal/15 text-teal"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Weekly Prep
            </button>
          </div>
        </div>
      </div>

      {activeTab === "plan" ? (
        <>
          <Header targets={targets} totals={totals} />
          <DayModeSelector activeMode={activeMode} onModeChange={setActiveMode} />

          {isGuidanceMode ? (
            <GuidancePanel
              sections={
                activeMode === "travelling"
                  ? TRAVELLING_GUIDANCE
                  : BUSINESS_GUIDANCE
              }
            />
          ) : (
            <>
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
                <div className="space-y-3">
                  {mealSlots.map((slot) => (
                    <MealSlot
                      key={slot.slotId}
                      slot={slot}
                      isOnTheRoad={isOnTheRoad}
                      onSwap={setSwapSlotId}
                      onAdjust={setAdjustSlotId}
                      onRemove={handleRemove}
                      onRecipeClick={setViewRecipe}
                    />
                  ))}

                  {oneOffs.map((food) => (
                    <OneOffSlot
                      key={food.id}
                      food={food}
                      onRemove={() => handleRemoveOneOff(food.id)}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-3">
                <AddOneOff onAdd={handleAddOneOff} />
              </div>
            </>
          )}

          <SupportingContent />
        </>
      ) : (
        <WeeklyPrep />
      )}

      {swapSlotId && (
        <SwapModal
          onSelect={handleSwap}
          onClose={() => setSwapSlotId(null)}
        />
      )}
      {adjustSlotId && adjustSlot && (
        <AdjustPortionModal
          slot={adjustSlot}
          onConfirm={handleAdjustConfirm}
          onClose={() => setAdjustSlotId(null)}
        />
      )}
      {viewRecipe && (
        <RecipeModal
          recipe={viewRecipe.recipe}
          portion={viewRecipe.portion}
          onClose={() => setViewRecipe(null)}
        />
      )}
    </div>
  );
}
