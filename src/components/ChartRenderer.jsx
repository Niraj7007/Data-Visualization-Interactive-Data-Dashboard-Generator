import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ChartRenderer({
  chart,
  data,
  onDelete = () => {},
  onEdit = () => {},
  onZoom = () => {},
  readOnly = false,
}) {
  const stop = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const filteredData =
    chart.filterKey && chart.filterValue
      ? data.filter(
          (row) =>
            String(row[chart.filterKey]) ===
            String(chart.filterValue)
        )
      : data;

  const pieData =
    chart.type === "pie"
      ? Object.values(
          filteredData.reduce((acc, row) => {
            const key = row[chart.xKey];
            const value = Number(row[chart.yKey]);
            if (!key || isNaN(value) || value <= 0) return acc;
            if (!acc[key]) acc[key] = { name: key, value: 0 };
            acc[key].value += value;
            return acc;
          }, {})
        )
      : [];

  if (chart.type === "pie" && pieData.length === 0) {
    return (
      <div className="border rounded-xl p-4 h-72 bg-white flex items-center justify-center text-gray-500">
        No valid data for pie chart
      </div>
    );
  }

  return (
    <div className="border rounded-xl p-4 h-72 bg-white">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-2">
        {/* DRAG HANDLE */}
        <span className="drag-handle font-medium truncate cursor-move select-none">
          {chart.title}
        </span>

        {!readOnly && (
          <div className="flex gap-2">
            <button
              type="button"
              onMouseDown={stop}
              onClick={(e) => {
                stop(e);
                onEdit();
              }}
              className="text-gray-500 hover:text-indigo-600"
            >
              ⚙️
            </button>

            <button
              type="button"
              onMouseDown={stop}
              onClick={(e) => {
                stop(e);
                onZoom();
              }}
              className="text-gray-500 hover:text-green-600"
            >
              🔍
            </button>

            <button
              type="button"
              onMouseDown={stop}
              onClick={(e) => {
                stop(e);
                onDelete();
              }}
              className="text-gray-500 hover:text-red-500"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      <ResponsiveContainer width="100%" height="100%">
        {chart.type === "line" && (
          <LineChart data={filteredData}>
            <XAxis dataKey={chart.xKey} />
            <YAxis />
            <Tooltip />
            <Line
              dataKey={chart.yKey}
              stroke={chart.color}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        )}

        {chart.type === "bar" && (
          <BarChart data={filteredData}>
            <XAxis dataKey={chart.xKey} />
            <YAxis />
            <Tooltip />
            <Bar dataKey={chart.yKey} fill={chart.color} />
          </BarChart>
        )}

        {chart.type === "area" && (
          <AreaChart data={filteredData}>
            <XAxis dataKey={chart.xKey} />
            <YAxis />
            <Tooltip />
            <Area
              dataKey={chart.yKey}
              stroke={chart.color}
              fill={chart.color}
              fillOpacity={0.3}
            />
          </AreaChart>
        )}

        {chart.type === "pie" && (
          <PieChart>
            <Tooltip />
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
            >
              {pieData.map((_, i) => (
                <Cell key={i} fill={chart.color} />
              ))}
            </Pie>
          </PieChart>
        )}

        {chart.type === "scatter" && (
          <ScatterChart>
            <XAxis dataKey={chart.xKey} />
            <YAxis dataKey={chart.yKey} />
            <Tooltip />
            <Scatter data={filteredData} fill={chart.color} />
          </ScatterChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
