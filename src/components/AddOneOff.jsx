import { useState } from "react";

export default function AddOneOff({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    calories: "",
    protein: "",
    fibre: "",
    upf: false,
  });

  const handleSubmit = () => {
    if (!form.name || !form.calories) return;
    onAdd({
      name: form.name,
      calories: Number(form.calories) || 0,
      protein: Number(form.protein) || 0,
      fibre: Number(form.fibre) || 0,
      upf: form.upf,
    });
    setForm({ name: "", calories: "", protein: "", fibre: "", upf: false });
    setOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-5 py-4 bg-surface rounded-xl border border-dashed border-slate-600/50 text-slate-400 hover:text-teal hover:border-teal/30 transition-all cursor-pointer"
      >
        <span className="text-sm font-medium">
          {open ? "− Close" : "+ Add a one-off food"}
        </span>
      </button>

      {open && (
        <div className="mt-3 bg-surface rounded-xl p-5 border border-slate-700/50 space-y-4 animate-in">
          <div>
            <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">
              Food Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Protein Bar"
              className="w-full bg-navy border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">
                Calories
              </label>
              <input
                type="number"
                value={form.calories}
                onChange={(e) => setForm({ ...form, calories: e.target.value })}
                placeholder="0"
                className="w-full bg-navy border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">
                Protein (g)
              </label>
              <input
                type="number"
                value={form.protein}
                onChange={(e) => setForm({ ...form, protein: e.target.value })}
                placeholder="0"
                className="w-full bg-navy border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">
                Fibre (g)
              </label>
              <input
                type="number"
                value={form.fibre}
                onChange={(e) => setForm({ ...form, fibre: e.target.value })}
                placeholder="0"
                className="w-full bg-navy border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <label className="text-xs text-slate-400 uppercase tracking-wider">UPF</label>
            <button
              onClick={() => setForm({ ...form, upf: !form.upf })}
              className={`w-12 h-6 rounded-full transition-colors cursor-pointer border-none relative ${
                form.upf ? "bg-red-500" : "bg-slate-600"
              }`}
            >
              <span
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  form.upf ? "translate-x-6" : "translate-x-0.5"
                }`}
              />
            </button>
            <span className="text-xs text-slate-400">{form.upf ? "Yes" : "No"}</span>
          </div>
          <button
            onClick={handleSubmit}
            disabled={!form.name || !form.calories}
            className="w-full py-3 bg-teal text-navy font-semibold rounded-xl hover:bg-teal-dark transition-colors cursor-pointer border-none text-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Add Food
          </button>
        </div>
      )}
    </div>
  );
}
