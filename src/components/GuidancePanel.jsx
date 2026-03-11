import { useState } from "react";

export default function GuidancePanel({ sections }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="space-y-3">
        {sections.map((section, i) => (
          <div
            key={i}
            className="bg-surface rounded-xl border border-slate-700/50 overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full text-left px-5 py-4 flex items-center justify-between cursor-pointer bg-transparent border-none"
            >
              <span className="text-sm font-semibold text-white">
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
