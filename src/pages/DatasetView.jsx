import { useParams } from "react-router";
import { useData } from "../context/DataContext";
import { useState } from "react";
import ChartModal from "../components/ChartModal";
import ChartCard from "../components/ChartCard";

export default function DatasetView() {
  const { id } = useParams();
  const { datasets, charts } = useData();
  const dataset = datasets.find(d => d.id === id);
  const datasetCharts = charts[id] || [];
  const [modal, setModal] = useState(false);

  if (!dataset) return <h1>Not Found</h1>;
  const columns = Object.keys(dataset.rows[0] || {});

  return (
    <div>
      <h1>{dataset.name}</h1>
      <button onClick={() => setModal(true)}>+ Add Chart</button>

      {modal && <ChartModal datasetId={id} columns={columns} onClose={() => setModal(false)} />}

      <div className="charts">
        {datasetCharts.map(c => (
          <ChartCard key={c.id} chart={c} data={dataset.rows} />
        ))}
      </div>
    </div>
  );
}
