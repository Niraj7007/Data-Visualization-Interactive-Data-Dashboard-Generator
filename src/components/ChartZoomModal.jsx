import { useEffect } from "react";

export default function ChartZoomModal({
  chart,
  children,
  onClose,
}) {
  // Close on ESC
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      {/* MODAL */}
      <div
        className="bg-white w-[95vw] h-[95vh] rounded-xl p-6 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold truncate">
            {chart.title}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 text-xl"
          >
            ✕
          </button>
        </div>

        {/* CHART CONTENT */}
        <div className="flex-1">
          {children}
        </div>
      </div>
    </div>
  );
}
