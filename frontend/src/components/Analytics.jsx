import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#22c55e", "#ef4444"];

const Analytics = ({ data, dark }) => {
  const inStockItems = data.filter((d) => d.stock > 0);
  const outStockItems = data.filter((d) => d.stock === 0);

  const total = data.length;
  const inStock = inStockItems.length;
  const outStock = outStockItems.length;

  const chartData = [
    { name: "In Stock", value: inStock },
    { name: "Out of Stock", value: outStock },
  ];

  const getInsight = () => {
    if (outStock === 0)
      return "All medicines are available. Inventory is in a healthy state.";
    if (outStock > total / 2)
      return "High number of medicines are out of stock. Immediate restocking required.";
    return "Some medicines are unavailable. Consider checking alternatives.";
  };

  return (
    <div
      className={`h-full overflow-y-auto rounded-2xl p-5 shadow-xl transition ${
        dark
          ? "bg-gray-900 border border-gray-800 text-white"
          : "bg-white border border-gray-200 text-black"
      }`}
    >
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-lg font-semibold tracking-tight">
          Inventory Insights
        </h2>
        <p className="text-sm text-gray-400">
          Real-time medicine analytics
        </p>
      </div>

      {/* 🔥 Stat Cards */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        
        {/* Total */}
        <div className="p-4 rounded-xl bg-gray-100 hover:shadow-md transition text-center">
          <p className="text-xs text-gray-500">Total</p>
          <p className="text-lg font-semibold">{total}</p>
        </div>

        {/* Available */}
        <div className="p-4 rounded-xl bg-green-100 text-green-700 hover:shadow-md transition text-center">
          <p className="text-xs">Available</p>
          <p className="text-lg font-semibold">{inStock}</p>
        </div>

        {/* Out */}
        <div className="p-4 rounded-xl bg-red-100 text-red-700 hover:shadow-md transition text-center">
          <p className="text-xs">Out</p>
          <p className="text-lg font-semibold">{outStock}</p>
        </div>

      </div>

      {/* Chart */}
      <div className="h-48">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              innerRadius={45}
              outerRadius={75}
              paddingAngle={4}
            >
              {chartData.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Insight */}
      <div className="mt-5 p-3 rounded-xl bg-blue-100 text-blue-700 text-sm leading-relaxed">
        {getInsight()}
      </div>

      <div className="my-5 border-t border-gray-200"></div>

      {/* ❌ Out of Stock */}
      {outStock > 0 && (
        <div className="mb-5">
          <h3 className="text-sm font-semibold text-red-500 mb-2">
            Critical: Out of Stock
          </h3>

          <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto pr-1">
            {outStockItems.map((item, i) => (
              <span
                key={i}
                className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition"
              >
                {item.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ✅ Available */}
      <div>
        <h3 className="text-sm font-semibold text-green-500 mb-2">
          Available Medicines
        </h3>

        <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto pr-1">
          {inStockItems.map((item, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700 hover:bg-green-200 transition"
            >
              {item.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;