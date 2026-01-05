import { useState } from "react";

const COLORS = [
  { name: "Indigo", value: "#6366f1" },
  { name: "Emerald", value: "#10b981" },
  { name: "Amber", value: "#f59e0b" },
  { name: "Rose", value: "#f43f5e" },
];

const CHART_TYPES = [
  { id: "bar", label: "Bar Chart", desc: "Compare values across categories" },
  { id: "line", label: "Line Chart", desc: "Show trends over time" },
  { id: "area", label: "Area Chart", desc: "Display volume changes" },
  { id: "pie", label: "Pie Chart", desc: "Show proportions of a whole" },
  { id: "scatter", label: "Scatter Plot", desc: "Reveal correlations" },
];

export default function AddChartModal({ columns, onClose, onCreate }) {
  const [step, setStep] = useState(1);
  const [type, setType] = useState(null);

  const [title, setTitle] = useState("");
  const [xKey, setXKey] = useState("");
  const [yKey, setYKey] = useState("");
  const [color, setColor] = useState(COLORS[0].value);

  const handleCreate = () => {
    if (!xKey || !yKey) {
      alert("Select X and Y axis");
      return;
    }

    onCreate({
      id: `chart_${Date.now()}`,
      type,
      title: title || "Untitled Chart",
      xKey,
      yKey,
      color,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[600px] rounded-xl shadow-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Create Chart</h2>
          <button onClick={onClose} className="text-gray-400 text-xl">
            ×
          </button>
        </div>

        {/* STEP 1 — Choose chart type */}
        {step === 1 && (
          <div className="space-y-3">
            <p className="text-sm text-gray-500 mb-2">
              Choose a visualization type
            </p>

            {CHART_TYPES.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  setType(c.id);
                  setStep(2);
                }}
                className="w-full border rounded-xl p-4 text-left hover:border-indigo-500 transition"
              >
                <div className="font-medium">{c.label}</div>
                <div className="text-sm text-gray-500">{c.desc}</div>
              </button>
            ))}

            <div className="flex justify-end pt-4">
              <button
                className="px-4 py-2 border rounded-lg"
                onClick={onClose}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 — Configure chart */}
        {step === 2 && (
          <div className="space-y-4">
            <button
              onClick={() => setStep(1)}
              className="text-sm text-indigo-600"
            >
              ← Change chart type
            </button>

            <input
              placeholder="Chart title"
              className="w-full border rounded-lg px-3 py-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <div className="grid grid-cols-2 gap-4">
              <select
                className="border rounded-lg px-3 py-2"
                value={xKey}
                onChange={(e) => setXKey(e.target.value)}
              >
                <option value="">Select X axis</option>
                {columns.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>

              <select
                className="border rounded-lg px-3 py-2"
                value={yKey}
                onChange={(e) => setYKey(e.target.value)}
              >
                <option value="">Select Y axis</option>
                {columns.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Colors */}
            <div>
              <div className="text-sm font-medium mb-2">Color</div>
              <div className="flex gap-3">
                {COLORS.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => setColor(c.value)}
                    className={`w-8 h-8 rounded-full border-2 ${
                      color === c.value
                        ? "border-black"
                        : "border-transparent"
                    }`}
                    style={{ background: c.value }}
                  />
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button
                className="px-4 py-2 border rounded-lg"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
                onClick={handleCreate}
              >
                Create Chart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
