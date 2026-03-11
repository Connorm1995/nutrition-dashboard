import { useState } from "react";

const SECTIONS = [
  {
    emoji: "\ud83d\ude97",
    title: "On The Road Picks",
    content: [
      "Circle K: Avonmore Protein Milk 500ml (250 kcal, 25g protein).",
      "Manhattan Popcorn 25g (110 kcal, high fibre).",
      "1–2 pieces of fruit - bananas and apples travel well.",
      "Applegreen: similar options available. Look for pre-made salads or wraps.",
      "Build your own deli salad - 1 fist protein (chicken/tuna/eggs), 2 fists veg, go easy on mayo-based dressings."
    ]
  },
  {
    emoji: "\u2708\ufe0f",
    title: "Airport & Travel",
    content: [
      "Lounge: go for eggs or smoked salmon if available.",
      "Grab protein-based snacks airside - protein bars, nuts, or jerky.",
      "On the plane: skip the hot meal if it's poor quality, eat beforehand.",
      "Hydrate well - aim for 500ml water before boarding."
    ]
  },
  {
    emoji: "\ud83d\udcaa",
    title: "Boost My Protein",
    content: [
      "Add a protein yoghurt to any meal.",
      "Stir whey into your porridge or yogurt.",
      "Add a tin of tuna to any salad or wrap.",
      "Keep hard-boiled eggs in the fridge - 2 eggs = 12g protein."
    ]
  },
  {
    emoji: "\ud83d\udc8a",
    title: "Supplement Protocol",
    content: [
      "Creatine 5g daily with breakfast.",
      "Vitamin D3 2000IU daily.",
      "Omega-3 fish oil 2 caps with dinner.",
      "Magnesium glycinate 400mg before bed."
    ]
  }
];

export default function SupportingContent() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Supporting Content
      </h2>
      <div className="space-y-2">
        {SECTIONS.map((section, i) => (
          <div
            key={i}
            className="bg-surface rounded-xl border border-slate-700/50 overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full text-left px-5 py-4 flex items-center justify-between cursor-pointer bg-transparent border-none"
            >
              <span className="text-sm font-semibold text-white flex items-center gap-2">
                <span>{section.emoji}</span>
                {section.title}
              </span>
              <svg
                className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                  openIndex === i ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openIndex === i && (
              <div className="px-5 pb-4">
                <ul className="space-y-2">
                  {section.content.map((line, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-slate-300 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal/60 mt-1.5 flex-shrink-0" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
