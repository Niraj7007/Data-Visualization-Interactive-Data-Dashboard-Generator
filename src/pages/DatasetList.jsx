import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ImportModal from "../components/ImportModal";
import logo from "../assets/dataviz.svg"

export default function DatasetList() {
  const [datasets, setDatasets] = useState([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const loadDatasets = () => {
    setDatasets(JSON.parse(localStorage.getItem("datasets") || "[]"));
  };

  useEffect(() => {
    loadDatasets();
    window.addEventListener("focus", loadDatasets);
    return () => window.removeEventListener("focus", loadDatasets);
  }, []);

  const openDataset = (id) => {
    localStorage.setItem("activeDataset", id);
    navigate("/dashboard");
  };

  const deleteDataset = (id) => {
    if (!window.confirm("Delete this dataset?")) return;

    const updated = datasets.filter((d) => d.id !== id);
    localStorage.setItem("datasets", JSON.stringify(updated));
    localStorage.removeItem(`charts_${id}`);

    if (localStorage.getItem("activeDataset") === id) {
      localStorage.removeItem("activeDataset");
    }

    setDatasets(updated);
  };

  const saveDataset = (dataset) => {
    const newDataset = {
      id: `ds_${Date.now()}`,
      name: dataset.name?.trim() || "Untitled Dataset",
      rows: dataset.rows,
      createdAt: new Date().toISOString(),
    };

    const existing = JSON.parse(localStorage.getItem("datasets") || "[]");
    localStorage.setItem("datasets", JSON.stringify([...existing, newDataset]));

    setOpen(false);
    loadDatasets();
  };

  /* ---------------- EMPTY STATE ---------------- */
  if (datasets.length === 0) {
    return (
      <>
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
          <div className=" p-6 rounded-3xl mb-6">
            <span className="inline-block">
              <img
                src={logo}
                alt="logo"
                className="w-[2000px] h-[100px]  object-contain"
              />
              
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-3">
            Create Beautiful Dashboards
          </h1>

          <p className="text-gray-600 max-w-xl mb-8">
            Upload your data and transform it into stunning, interactive
            visualizations. No coding required.
          </p>

          <button
            onClick={() => setOpen(true)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition"
          >
            Upload Dataset
          </button>
          <div className="flex gap-12 mt-14 text-gray-700 text-sm">
            <div>
              <h3 className="font-semibold">CSV Files</h3>
              <p className="text-gray-500">Upload spreadsheets</p>
            </div>
            <div>
              <h3 className="font-semibold">5 Chart Types</h3>
              <p className="text-gray-500">Bar, line, area & more</p>
            </div>
            <div>
              <h3 className="font-semibold">Drag & Drop</h3>
              <p className="text-gray-500">Arrange your charts</p>
            </div>
          </div>
        </div>

        {open && (
          <ImportModal onClose={() => setOpen(false)} onSave={saveDataset} />
        )}
      </>
    );
  }

  /* ---------------- DATASET LIST ---------------- */
  return (
    <>
      <div className="p-8 max-w-3xl mx-auto">
        <h1 className="text-xl font-semibold mb-4">Select a Dataset</h1>

        <div className="space-y-3">
          {datasets.map((d) => (
            <div
              key={d.id}
              className="border rounded-md px-4 py-3 flex justify-between items-center bg-white"
            >
              <div>
                <div className="font-medium text-sm">{d.name}</div>
                <div className="text-xs text-gray-500">
                  {d.rows.length} rows · {Object.keys(d.rows[0] || {}).length}{" "}
                  columns
                </div>
              </div>

              <div className="flex gap-4 text-sm">
                <button
                  onClick={() => openDataset(d.id)}
                  className="text-indigo-600 hover:underline"
                >
                  Open →
                </button>

                <button
                  onClick={() => deleteDataset(d.id)}
                  className="text-red-500 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <button
            onClick={() => setOpen(true)}
            className="text-indigo-600 hover:underline text-sm"
          >
            + Upload another dataset
          </button>
        </div>
      </div>

      {open && (
        <ImportModal onClose={() => setOpen(false)} onSave={saveDataset} />
      )}
    </>
  );
}
