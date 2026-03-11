export const RECIPES = [
  // BREAKFAST
  {
    id: "b1",
    name: "Greek Yogurt Bowl with Fruits & Granola",
    category: "Breakfast",
    calories: 475, protein: 35, fibre: 6, fat: 2, carbs: 50,
    prepTime: "5 mins",
    upf: false,
    coachNote: "High satiety, slow digesting - ideal before a long morning.",
    ingredients: ["Greek Yogurt 0% fat - 350g", "Frozen Berries - 100g", "Granola - 20g", "Apple - 1 small"],
    steps: ["Place 100g frozen berries in a microwave-safe dish and heat until melted.", "Add 350g of 0% fat Greek yogurt to the melted berries and stir.", "Slice 1 small apple and add to the bowl.", "Sprinkle 20g of granola on top."]
  },
  {
    id: "b2",
    name: "Overnight Oats",
    category: "Breakfast",
    calories: 660, protein: 45, fibre: 8, fat: 18, carbs: 85,
    prepTime: "10 mins (+overnight chill)",
    upf: false,
    coachNote: "Prep this the night before and it's ready to grab - no excuses on early mornings.",
    ingredients: ["Whey Protein - 0.5 scoop", "Oats - 60g", "Frozen Blueberries - 50g", "Peanut Butter - 1 tbsp", "Apple - 1 medium", "Flaxseed - 10g", "0% Greek Yogurt - 150g", "Cinnamon - optional"],
    steps: ["Combine oats, half a scoop of whey protein, and a pinch of cinnamon in a bowl.", "Mix in Greek yogurt until well combined. Fold in blueberries and diced apple.", "Cover and refrigerate overnight or for at least 4 hours.", "Before serving, stir and top with peanut butter and flaxseed."]
  },
  {
    id: "b3",
    name: "High Protein Omelette with Ham, Cheese & Veg",
    category: "Breakfast",
    calories: 550, protein: 45, fibre: 2, fat: 32, carbs: 8,
    prepTime: "10 mins",
    upf: false,
    image: "/images/omelette.png",
    coachNote: "Low carb, high protein - perfect if you have a big lunch planned.",
    ingredients: ["Eggs - 4 large", "Denny's Ham - 3 slices", "Spinach - 1 cup raw", "Mushrooms - 0.5 cup", "Cheese - 30g shredded"],
    steps: ["Crack 4 large eggs into a bowl and whisk thoroughly.", "Heat a non-stick skillet over medium heat and pour in the eggs.", "As eggs begin to set, add ham, spinach, and mushrooms.", "Sprinkle cheese over the top. Fold in half and cook until fully set."]
  },
  {
    id: "b4",
    name: "Protein Porridge",
    category: "Breakfast",
    calories: 688, protein: 45, fibre: 7, fat: 22, carbs: 85,
    prepTime: "10 mins",
    upf: false,
    coachNote: "Keeps you full for hours - great on training days when you need the fuel.",
    ingredients: ["Whey Protein - 1 scoop", "Oats - 60g", "Frozen Blueberries - 50g", "Peanut Butter - 1 tbsp", "Apple - 1 medium", "Flaxseed - 10g", "Light Milk/Water - 200ml"],
    steps: ["Mix oats with light milk or water in a microwave-safe bowl.", "Microwave on high for 2–3 minutes until oats are soft.", "Stir in whey protein and peanut butter until fully incorporated.", "Add blueberries and diced apple. Sprinkle flaxseed on top and serve warm."]
  },
  {
    id: "b5",
    name: "Overnight Protein Weetabix Cheesecake Bowl",
    category: "Breakfast",
    calories: 480, protein: 40, fibre: 6, fat: 10, carbs: 45,
    prepTime: "5 mins (+overnight chill)",
    upf: false,
    image: "/images/weetabix-cheesecake.png",
    coachNote: "Tastes like dessert, hits like a proper breakfast - client favourite.",
    ingredients: ["Weetabix - 2 biscuits", "Light milk - 50ml", "0% Greek yogurt - 200g", "Whey protein - 1 scoop", "Strawberries - 75g", "Peanut butter - 1 tsp (optional)"],
    steps: ["Crush 2 Weetabix into a bowl and mix with 50ml milk until a soft paste forms.", "In another bowl, mix Greek yogurt and protein powder until smooth.", "Spread creamy mix over the Weetabix base evenly.", "Top with sliced strawberries and a swirl of peanut butter. Refrigerate overnight."]
  },
  {
    id: "b6",
    name: "Bacon & Veg Egg Muffins (3 Muffins)",
    category: "Breakfast",
    calories: 430, protein: 35, fibre: 2, fat: 26, carbs: 6,
    prepTime: "25 mins (including baking)",
    upf: false,
    coachNote: "Make a batch on Sunday - they keep for 3 days and take 30 seconds to grab.",
    ingredients: ["Eggs - 4 whole", "Bacon medallions - 2, chopped", "Spinach - 1 handful, chopped", "Red pepper - 0.25, finely diced", "Red onion - 0.25, finely diced", "Light cheddar cheese - 15g grated"],
    steps: ["Preheat oven to 180°C (fan). Lightly grease 3 spaces in a muffin tin.", "Cook chopped bacon medallions in a pan until lightly browned.", "Whisk 4 eggs in a bowl. Stir in cooked bacon, chopped veg, cheese, and seasoning.", "Pour mix evenly into muffin moulds. Bake for 15–18 mins until set and golden."]
  },

  // LUNCH
  {
    id: "l1",
    name: "Chicken Salad Sandwich with Protein Yoghurt",
    category: "Lunch",
    calories: 512, protein: 57, fibre: 4, fat: 9, carbs: 38,
    prepTime: "5 mins",
    upf: false,
    coachNote: "Highest protein lunch in the plan - don't skip this one.",
    ingredients: ["Wholegrain bread - 2 slices", "Chicken breast slices (cooked) - 100g", "Lettuce - 10g", "Tomato - 20g", "Light mayonnaise - 1 tbsp", "Mustard - 1 tsp", "Protein yoghurt - 1 pot (e.g. Aldi Brooklea 200g)"],
    steps: ["Assemble the sandwich with cooked chicken slices, lettuce, tomato, light mayonnaise, and mustard.", "Serve with a protein yoghurt on the side."]
  },
  {
    id: "l2",
    name: "Chicken, Hummus & Sweet Chilli Wrap",
    category: "Lunch",
    calories: 472, protein: 39, fibre: 5, fat: 12, carbs: 47,
    prepTime: "15 mins",
    upf: false,
    coachNote: "Portable and filling - works cold if you're prepping ahead.",
    ingredients: ["Whole wheat wrap - 60g", "Chicken breast (cooked) - 100g", "Hummus - 30g", "Sweet chilli sauce - 15g", "Spinach - 30g"],
    steps: ["Cook chicken breast or use pre-cooked.", "Assemble the wrap with chicken, hummus, sweet chilli sauce, and spinach.", "Toast in a pan for 2 minutes on each side.", "Plate up and enjoy."]
  },
  {
    id: "l3",
    name: "Tuna Melt Wrap",
    category: "Lunch",
    calories: 480, protein: 42, fibre: 3, fat: 15, carbs: 45,
    prepTime: "15 mins",
    upf: false,
    coachNote: "A proper hot lunch in under 15 minutes - solid protein hit.",
    ingredients: ["Large tortilla wrap - 70g", "Tuna (drained) - 140g", "Reduced-fat cheddar - 30g", "0% Greek yoghurt - 50g", "Diced red onion - 20g", "Diced celery - 20g", "Light mayonnaise - 1 tbsp"],
    steps: ["Mix drained tuna with Greek yoghurt, light mayo, red onion, celery, salt, and pepper.", "Spread tuna mixture evenly over the tortilla and sprinkle cheese on top.", "Place tortilla in pan, cook 2–3 minutes, then fold in half.", "Cook another 2–3 minutes until cheese melts and tortilla is golden brown."]
  },
  {
    id: "l4",
    name: "Easy Chicken Burrito Bowl",
    category: "Lunch",
    calories: 504, protein: 48, fibre: 6, fat: 16, carbs: 66,
    prepTime: "15–20 mins",
    upf: false,
    coachNote: "Great for meal prep - make 3 of these on Sunday and you're sorted.",
    ingredients: ["Uncle Ben's Microwave Rice - 125g (half packet)", "Chicken breast (uncooked) - 100g", "Black beans - 60g", "Sweetcorn - 50g", "Avocado - 40g", "0% Greek yoghurt - 50g", "Salsa - 2 tbsp", "Cheddar cheese - 10g"],
    steps: ["Cook microwave rice per package instructions.", "Season chicken with salt and pepper. Cook in a non-stick pan 5–7 mins each side. Slice into strips.", "Heat black beans and sweetcorn in microwave.", "Layer rice, beans, sweetcorn, chicken, and avocado in a bowl. Top with yoghurt, salsa, and cheese."]
  },
  {
    id: "l5",
    name: "Easy Chicken Pasta Salad",
    category: "Lunch",
    calories: 500, protein: 42, fibre: 5, fat: 15, carbs: 55,
    prepTime: "20 mins",
    upf: false,
    coachNote: "Batch this on Sunday - it keeps 3 days and takes the stress out of lunches.",
    ingredients: ["Pasta - 50g dry weight", "Chicken breast (cooked) - 100g", "Cherry tomatoes - 50g", "Cucumber - 50g", "Red onion - 30g", "Feta cheese - 25g", "Dressing: tsp olive oil + tbsp balsamic vinegar + tsp honey"],
    steps: ["Cook pasta according to package instructions.", "Mix with diced chicken, chopped vegetables, and crumbled feta cheese.", "Whisk dressing ingredients together and pour over salad.", "Toss to combine. Chill and serve."]
  },
  {
    id: "l6",
    name: "High-Protein Chicken Caesar Salad",
    category: "Lunch",
    calories: 510, protein: 38, fibre: 5, fat: 23, carbs: 30,
    prepTime: "15–25 mins",
    upf: false,
    coachNote: "Works hot or cold - restaurant quality in your own kitchen.",
    ingredients: ["Chicken breast - 150g raw", "Cos or romaine lettuce - 2 large handfuls", "Light Caesar dressing - 20g", "Shaved parmesan - 15g", "Croutons - 20g (or 100g roasted baby potatoes)"],
    steps: ["Grill or air-fry chicken with salt, pepper, and garlic powder. Slice once rested.", "Prep lettuce in a large bowl.", "Add croutons or roasted baby potatoes.", "Top with sliced chicken, parmesan, and dressing. Serve warm or cold."]
  },

  // DINNER
  {
    id: "d1",
    name: "Crispy Sticky Chicken & Rice",
    category: "Dinner",
    calories: 535, protein: 42, fibre: 4, fat: 8, carbs: 62,
    prepTime: "~30 mins",
    upf: false,
    coachNote: "High protein, big flavour - feels like a treat but hits your targets.",
    ingredients: ["Chicken breast - 125g uncooked", "Cornflour - 0.5 tbsp", "Light soy sauce - 1 tbsp", "Sweet chilli sauce - 1 tbsp", "Minced ginger - 1 tsp", "Minced garlic - 1 tsp", "Cooked white rice - 150g", "Broccoli florets - 75g", "Olive oil - 0.5 tbsp"],
    steps: ["Cut chicken into cubes and toss in cornflour until evenly coated.", "Heat olive oil in a pan over medium-high heat. Cook chicken until golden and crispy. Remove and set aside.", "Add soy sauce, sweet chilli, ginger, and garlic to the same pan. Cook 2–3 mins until slightly thickened.", "Return chicken to pan, toss to coat, and cook 2 more minutes. Serve with rice and broccoli."]
  },
  {
    id: "d2",
    name: "Easy Chicken Korma",
    category: "Dinner",
    calories: 490, protein: 45, fibre: 3, fat: 19, carbs: 43,
    prepTime: "30–35 mins",
    upf: false,
    coachNote: "Batch-cook this - it gets better on day 2 and freezes perfectly.",
    ingredients: ["Chicken breast - 125g (per serving)", "Olive oil - 0.25 tbsp", "Onion - 0.25", "Reduced fat coconut milk - 0.25 can", "Patak's Korma Paste - 24g (per serving)", "Cooked rice - 150g (per serving)"],
    steps: ["Cook rice per package instructions.", "Heat oil in a saucepan. Add onion and cook until soft.", "Add korma paste. Stir occasionally until reduced.", "Add chicken and fry until sealed. Add coconut milk and simmer 15 minutes."]
  },
  {
    id: "d3",
    name: "Creamy Chicken & Broccoli Pasta",
    category: "Dinner",
    calories: 580, protein: 50, fibre: 5, fat: 12, carbs: 63,
    prepTime: "20 mins",
    upf: false,
    coachNote: "One pan, 20 minutes, 50g protein - this one earns its place in the rotation.",
    ingredients: ["Chicken breast - 100g diced", "Pasta - 75g uncooked", "Light Philadelphia cream cheese - 50g", "Chicken stock - 100ml", "Broccoli florets - 100g", "Dried oregano - 1 tsp", "Parmesan - 5g grated"],
    steps: ["Dice chicken and cook in a pan until golden brown.", "Cook pasta until al dente, adding broccoli in the last 3–4 minutes. Drain and set aside.", "In the same pan, add chicken stock and bring to a simmer. Stir in cream cheese and oregano.", "Add pasta, broccoli, and chicken to the sauce. Stir until well coated. Top with parmesan."]
  },
  {
    id: "d4",
    name: "Easy Spaghetti Bolognaise",
    category: "Dinner",
    calories: 570, protein: 51, fibre: 5, fat: 16, carbs: 55,
    prepTime: "30–40 mins",
    upf: false,
    coachNote: "A proper weeknight staple - 5% mince keeps it lean without losing the taste.",
    ingredients: ["5% lean steak mince - 150g", "Passata - 200g", "Dried oregano - 1 tsp", "Dried basil - 1 tsp", "Sugar - 1 tsp", "Spaghetti - 70g uncooked", "Parmesan - 10g", "Olive oil - 1 tsp"],
    steps: ["Cook steak mince in olive oil over medium heat until browned. Season with salt and pepper.", "Add passata, oregano, basil, and sugar. Stir well.", "Simmer on low heat for 15–20 minutes.", "Cook spaghetti per package instructions, drain. Serve bolognaise over pasta with parmesan."]
  },
  {
    id: "d5",
    name: "Salmon Tray Bake",
    category: "Dinner",
    calories: 532, protein: 31, fibre: 4, fat: 30, carbs: 36,
    prepTime: "~30 mins",
    upf: false,
    coachNote: "Omega-3s aid recovery - particularly good on training days.",
    ingredients: ["Salmon darne - 125g", "Baby potatoes - 150g cooked weight", "Asparagus - 100g trimmed", "Cherry tomatoes - 100g", "Olive oil - 1 tbsp", "Balsamic vinegar - 1 tbsp"],
    steps: ["Boil baby potatoes until fully cooked, drain and cut in half.", "Preheat oven to 180°C.", "Place salmon skin side up on a roasting tray. Scatter potatoes, asparagus, and tomatoes around it.", "Drizzle olive oil and balsamic vinegar over everything. Roast for 12 minutes."]
  },
  {
    id: "d6",
    name: "Lemon Herb Haddock with Sweet Potato Wedges & Slaw",
    category: "Dinner",
    calories: 490, protein: 35, fibre: 6, fat: 18, carbs: 35,
    prepTime: "20 mins",
    upf: false,
    coachNote: "Light but satisfying - a good choice when you want something clean at the end of the day.",
    ingredients: ["Haddock fillet - 160g raw", "Sweet potato - 150g cut into wedges", "Red cabbage - handful shredded", "Carrot - 1 small grated", "Greek yogurt - 1 tbsp", "Olive oil - 1 tsp", "Lemon zest, salt, pepper, paprika"],
    steps: ["Toss sweet potato wedges with olive oil, salt, and paprika. Air-fry or roast at 200°C for ~25 mins.", "Pan-fry or oven bake haddock with lemon zest, salt, and black pepper.", "Mix cabbage, carrot, and optional apple with yogurt and a squeeze of lemon juice for the slaw.", "Serve haddock with wedges and slaw alongside."]
  }
];

export const DAY_MODES = [
  { id: "standard", label: "Standard", emoji: "\ud83d\uddd3\ufe0f", calories: 2400, protein: 185, fibre: 35 },
  { id: "cardio", label: "Cardio", emoji: "\ud83c\udfc3", calories: 2750, protein: 195, fibre: 35 },
  { id: "ontheroad", label: "On The Road", emoji: "\ud83d\ude97", calories: 2400, protein: 185, fibre: 30 },
  { id: "travelling", label: "Travelling", emoji: "\u2708\ufe0f", calories: 2200, protein: 175, fibre: 25 },
  { id: "business", label: "Business Away", emoji: "\ud83c\udfe8", calories: 2200, protein: 175, fibre: 25 },
];

export const DEFAULT_MEAL_SLOTS = [
  { slotId: "breakfast", label: "Breakfast", recipeId: "b1", portion: 1 },
  { slotId: "midmorning", label: "Mid-Morning", recipeId: "b5", portion: 1 },
  { slotId: "lunch", label: "Lunch", recipeId: "l1", portion: 1 },
  { slotId: "afternoon", label: "Afternoon Snack", recipeId: "l2", portion: 0.5 },
  { slotId: "dinner", label: "Dinner", recipeId: "d5", portion: 1 },
];

export const TRAVELLING_GUIDANCE = [
  {
    title: "Airport & Lounge Strategy",
    content: [
      "Head to the lounge early - go for eggs, smoked salmon, or a simple salad if available.",
      "Grab a protein-based snack airside: protein bar, nuts, or a chicken wrap.",
      "Avoid high-sugar smoothies and pastries - they spike energy then crash it.",
      "Hydrate well before boarding. Aim for 500ml water before you get on the plane."
    ]
  },
  {
    title: "What To Order On The Plane",
    content: [
      "If the hot meal is poor quality (processed, low protein), skip it and eat beforehand.",
      "Choose the protein option if available - chicken over pasta.",
      "Bring your own snacks: protein bar, nuts, or jerky for a reliable backup.",
      "Avoid alcohol on flights - it dehydrates you and disrupts sleep."
    ]
  },
  {
    title: "Petrol Station Picks",
    content: [
      "Circle K: Avonmore Protein Milk 500ml = 250 kcal, 25g protein.",
      "Manhattan Popcorn 25g bag = 110 kcal, high fibre.",
      "Pick up 1–2 pieces of fruit - bananas and apples travel well.",
      "Skip the deli rolls and meal deals - they're usually UPF-heavy."
    ]
  }
];

export const BUSINESS_GUIDANCE = [
  {
    title: "Buffet Breakfast Strategy",
    content: [
      "Start with eggs - scrambled, poached, or omelette. That's your protein base.",
      "Add smoked salmon or ham if available for extra protein.",
      "One slice of toast or small portion of oats - keep carbs moderate.",
      "Skip the pastries, cereal, and juices. They're empty calories that won't keep you full."
    ]
  },
  {
    title: "Restaurant Lunch - How To Order",
    content: [
      "Lead with protein: grilled chicken, fish, or steak.",
      "Ask for dressings and sauces on the side so you control the amount.",
      "Swap chips for a side salad or steamed veg - small change, big impact.",
      "Don't skip lunch to 'save calories' for dinner - it backfires every time."
    ]
  },
  {
    title: "Dinner Out & Alcohol - How To Handle It",
    content: [
      "One or two drinks max - choose spirits with a low-cal mixer or a glass of wine.",
      "Avoid cocktails and pints - they add hundreds of hidden calories.",
      "Order a protein-based main: steak, fish, or chicken. Share a dessert if needed.",
      "Eating well at dinner starts with not arriving starving - eat properly during the day."
    ]
  }
];

export const WEEKLY_PREP_DINNERS = ["d1", "d2", "d3", "d4", "d5"];
