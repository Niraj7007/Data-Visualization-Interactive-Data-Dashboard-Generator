import { useEffect, useState } from "react";

export default function EditChartModal({
  chart,
  columns,
  onClose,
  onSave,
}) {
  const [title, setTitle] = useState(chart.title);
  const [xKey, setXKey] = useState(chart.xKey);
  const [yKey, setYKey] = useState(chart.yKey);
  const [color, setColor] = useState(chart.color);

  const [filterKey, setFilterKey] = useState(chart.filterKey || "");
  const [filterValue, setFilterValue] = useState(chart.filterValue || "");

  // Close on ESC
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleSave = () => {
    if (!xKey || !yKey) {
      alert("X and Y axis are required");
      return;
    }

    onSave({
      ...chart,
      title,
      xKey,
      yKey,
      color,
      filterKey,
      filterValue,
    });
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      onClick={onClose}
    >
      {/* MODAL */}
      <div
        className="bg-white w-[520px] rounded-xl p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold mb-5">
          Chart Settings
        </h2>

        {/* TITLE */}
        <label className="text-sm font-medium">Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded-lg p-2 mb-4"
        />

        {/* AXES */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-medium">X Axis</label>
            <select
              value={xKey}
              onChange={(e) => setXKey(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1"
            >
              {columns.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Y Axis</label>
            <select
              value={yKey}
              onChange={(e) => setYKey(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1"
            >
              {columns.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* FILTER */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-medium">
              Filter column (optional)
            </label>
            <select
              value={filterKey}
              onChange={(e) => setFilterKey(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1"
            >
              <option value="">None</option>
              {columns.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {filterKey && (
            <div>
              <label className="text-sm font-medium">
                Filter value
              </label>
              <input
                value={filterValue}
                onChange={(e) =>
                  setFilterValue(e.target.value)
                }
                className="w-full border rounded-lg p-2 mt-1"
                placeholder="e.g. AAPL"
              />
            </div>
          )}
        </div>

        {/* COLOR */}
        <label className="text-sm font-medium">Color</label>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="block w-12 h-10 p-1 border rounded mb-6"
        />

        {/* ACTIONS */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
