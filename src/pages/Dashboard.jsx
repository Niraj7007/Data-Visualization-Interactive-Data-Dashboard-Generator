import { useEffect, useState } from "react";
import AddChartModal from "../components/AddChartModal";
import ChartRenderer from "../components/ChartRenderer";
import EditChartModal from "../components/EditChartModal";
import ChartZoomModal from "../components/ChartZoomModal";
import GridLayout from "react-grid-layout";

export default function Dashboard() {
  const [dataset, setDataset] = useState(null);
  const [charts, setCharts] = useState([]);
  const [open, setOpen] = useState(false);

  const [editingChart, setEditingChart] = useState(null);
  const [zoomChart, setZoomChart] = useState(null);

  /* ---------------- LOAD DATASET + CHARTS ---------------- */
  useEffect(() => {
    const activeId = localStorage.getItem("activeDataset");
    const datasets = JSON.parse(localStorage.getItem("datasets") || "[]");
    if (!activeId) return;

    const found = datasets.find((d) => d.id === activeId);
    if (!found) return;

    setDataset(found);

    const storedCharts = JSON.parse(
      localStorage.getItem(`charts_${activeId}`) || "[]"
    );
    setCharts(storedCharts);
  }, []);

  /* ---------------- ADD CHART ---------------- */
  const addChart = (chart) => {
    const chartWithLayout = {
      ...chart,
      layout: {
        i: chart.id,
        x: (charts.length * 6) % 12, // side-by-side
        y: Infinity,
        w: 6,
        h: 4,
      },
    };

    setCharts((prev) => {
      const updated = [...prev, chartWithLayout];
      localStorage.setItem(
        `charts_${dataset.id}`,
        JSON.stringify(updated)
      );
      return updated;
    });

    setOpen(false);
  };

  /* ---------------- UPDATE CHART (SETTINGS) ---------------- */
  const updateChart = (updatedChart) => {
    setCharts((prev) => {
      const updated = prev.map((c) =>
        c.id === updatedChart.id ? updatedChart : c
      );

      localStorage.setItem(
        `charts_${dataset.id}`,
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  /* ---------------- DELETE CHART ---------------- */
  const deleteChart = (chartId) => {
    setCharts((prev) => {
      const updated = prev.filter((c) => c.id !== chartId);
      localStorage.setItem(
        `charts_${dataset.id}`,
        JSON.stringify(updated)
      );
      return updated;
    });
  };

  /* ---------------- SAVE LAYOUT ---------------- */
  const onLayoutChange = (layout) => {
    setCharts((prev) => {
      const updated = prev.map((chart) => ({
        ...chart,
        layout: layout.find((l) => l.i === chart.id),
      }));

      localStorage.setItem(
        `charts_${dataset.id}`,
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  /* ---------------- GUARD ---------------- */
  if (!dataset) {
    return (
      <div className="p-10 text-gray-500">
        No dataset loaded. Go back and select a dataset.
      </div>
    );
  }

  return (
    <div className="p-10 max-w-6xl mx-auto">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">{dataset.name}</h1>
        <button
          onClick={() => setOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          + Add Chart
        </button>
      </div>

      {/* EMPTY STATE */}
      {charts.length === 0 ? (
        <div className="border border-dashed rounded-xl h-56 flex flex-col items-center justify-center text-gray-500">
          <div>No charts yet. Create your first visualization!</div>
          <button
            onClick={() => setOpen(true)}
            className="text-indigo-600 mt-2"
          >
            + Add a chart
          </button>
        </div>
      ) : (
        <GridLayout
          className="layout"
          cols={12}
          rowHeight={10}
          width={1200}
          draggableHandle=".drag-handle"
          onLayoutChange={onLayoutChange}
        >
          {charts.map((chart) => (
            <div key={chart.id} data-grid={chart.layout}>
              <ChartRenderer
                chart={chart}
                data={dataset.rows}
                onDelete={() => deleteChart(chart.id)}
                onEdit={() => setEditingChart(chart)}
                onZoom={() => setZoomChart(chart)}
              />
            </div>
          ))}
        </GridLayout>
      )}

      {/* ADD MODAL */}
      {open && (
        <AddChartModal
          columns={Object.keys(dataset.rows[0] || {})}
          onClose={() => setOpen(false)}
          onCreate={addChart}
        />
      )}

      {/* EDIT MODAL */}
      {editingChart && (
        <EditChartModal
          chart={editingChart}
          columns={Object.keys(dataset.rows[0] || {})}
          onClose={() => setEditingChart(null)}
          onSave={(c) => {
            updateChart(c);
            setEditingChart(null);
          }}
        />
      )}

      {/* ZOOM MODAL */}
      {zoomChart && (
        <ChartZoomModal
          chart={zoomChart}
          onClose={() => setZoomChart(null)}
        >
          <ChartRenderer
            chart={zoomChart}
            data={dataset.rows}
          />
        </ChartZoomModal>
      )}
    </div>
  );
}
