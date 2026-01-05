import { useState } from "react";
import Papa from "papaparse";

export default function ImportModal({ onClose, onSave }) {
  const [datasetName, setDatasetName] = useState("");
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 🔹 Auto-set dataset name from file name (remove .csv)
    const nameFromFile = file.name.replace(/\.[^/.]+$/, "");
    setDatasetName(nameFromFile);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        setRows(result.data);
        setColumns(result.meta.fields || []);
      },
    });
  };

  const handleSave = () => {
    if (!rows.length) {
      alert("Please upload a CSV file first");
      return;
    }

    onSave({
      name: datasetName || "Untitled Dataset",
      rows,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[720px] rounded-xl shadow-lg p-8 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Import Data</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        {/* Dataset Name */}
        <label className="text-sm font-medium">Dataset Name</label>
        <input
          value={datasetName}
          onChange={(e) => setDatasetName(e.target.value)}
          placeholder="Dataset name"
          className="border rounded-lg w-full p-3 mt-1 mb-5"
        />

        {/* Upload */}
        <label className="block border rounded-xl p-4 text-center cursor-pointer bg-gray-50 hover:bg-gray-100 mb-4">
          <input
            type="file"
            accept=".csv"
            className="hidden"
            onChange={handleFile}
          />
          📁 Drop your CSV file here or click to browse
        </label>

        {/* Preview */}
        <div className="border rounded-xl overflow-hidden">
          {rows.length === 0 ? (
            <div className="h-40 flex flex-col items-center justify-center text-gray-500">
              <div className="text-3xl mb-2">📄</div>
              <div className="text-sm">Supports .csv files</div>
            </div>
          ) : (
            <div className="max-h-64 overflow-auto">
              <table className="w-full text-sm border-collapse">
                <thead className="sticky top-0 bg-gray-100">
                  <tr>
                    {columns.map((col) => (
                      <th
                        key={col}
                        className="border-b px-3 py-2 text-left font-medium"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(0, 10).map((row, i) => (
                    <tr key={i} className="odd:bg-white even:bg-gray-50">
                      {columns.map((col) => (
                        <td key={col} className="px-3 py-2 border-b">
                          {row[col]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
          {rows.length > 0 && <span>{rows.length} rows detected</span>}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg border"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Import Dataset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
