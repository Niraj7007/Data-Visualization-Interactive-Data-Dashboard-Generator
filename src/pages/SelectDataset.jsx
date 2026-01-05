import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SelectDataset() {
  const [datasets, setDatasets] = useState([]);
  const navigate = useNavigate();

  /* LOAD DATASETS */
  useEffect(() => {
    const stored = JSON.parse(
      localStorage.getItem("datasets") || "[]"
    );
    setDatasets(stored);
  }, []);

  /* OPEN DATASET */
  const openDataset = (id) => {
    localStorage.setItem("activeDataset", id);
    navigate("/dashboard");
  };

  /* DELETE DATASET */
  const deleteDataset = (id) => {
    if (!window.confirm("Delete this dataset permanently?")) return;

    // remove dataset
    const updated = datasets.filter((d) => d.id !== id);
    setDatasets(updated);
    localStorage.setItem("datasets", JSON.stringify(updated));

    // remove charts linked to dataset
    localStorage.removeItem(`charts_${id}`);

    // clear active dataset if needed
    if (localStorage.getItem("activeDataset") === id) {
      localStorage.removeItem("activeDataset");
    }
  };

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold mb-2">
        Select a Dataset
      </h1>
      <p className="text-gray-500 mb-8">
        Choose a dataset to visualize or upload a new one
      </p>

      <div className="space-y-4">
        {datasets.map((ds) => (
          <div
            key={ds.id}
            className="border rounded-xl p-5 flex justify-between items-center hover:shadow-sm transition"
          >
            {/* LEFT */}
            <div>
              <div className="font-medium text-lg">
                {ds.name}
              </div>
              <div className="text-sm text-gray-500">
                {ds.rows.length} rows ·{" "}
                {Object.keys(ds.rows[0] || {}).length} columns
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex gap-4">
              <button
                onClick={() => openDataset(ds.id)}
                className="text-indigo-600 font-medium hover:underline"
              >
                Open →
              </button>

              <button
                onClick={() => deleteDataset(ds.id)}
                className="text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {datasets.length === 0 && (
          <div className="text-gray-400 text-center py-20">
            No datasets uploaded yet
          </div>
        )}
      </div>
    </div>
  );
}
