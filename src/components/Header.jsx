export default function Header({ targets, totals }) {
  const upfPercent = totals.totalMeals > 0
    ? Math.round((totals.upfCount / totals.totalMeals) * 100)
    : 0;

  const metrics = [
    { label: "Calories", value: totals.calories, target: targets.calories, unit: "kcal" },
    { label: "Protein", value: totals.protein, target: targets.protein, unit: "g" },
    { label: "Fibre", value: totals.fibre, target: targets.fibre, unit: "g" },
    { label: "UPF", value: upfPercent, target: null, unit: "%" },
  ];

  return (
    <header className="px-4 pt-6 pb-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              James O'Brien
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              {new Date().toLocaleDateString("en-IE", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {metrics.map((m) => {
            const ratio = m.target ? m.value / m.target : null;
            const isOver = ratio !== null && ratio > 1.05;
            const isClose = ratio !== null && ratio >= 0.9 && ratio <= 1.05;

            return (
              <div
                key={m.label}
                className="bg-surface rounded-xl p-4 border border-slate-700/50"
              >
                <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">
                  {m.label}
                </p>
                <p className={`text-2xl font-bold tabular-nums ${
                  m.label === "UPF"
                    ? m.value === 0 ? "text-teal" : "text-amber-400"
                    : isOver
                      ? "text-red-400"
                      : isClose
                        ? "text-teal"
                        : "text-white"
                }`}>
                  {Math.round(m.value)}{m.unit}
                </p>
                {m.target && (
                  <div className="mt-2">
                    <div className="w-full bg-slate-700 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          isOver ? "bg-red-400" : "bg-teal"
                        }`}
                        style={{ width: `${Math.min(ratio * 100, 100)}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1">
                      / {m.target}{m.unit}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </header>
  );
}
