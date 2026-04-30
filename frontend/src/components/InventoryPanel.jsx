import { useNavigate } from "react-router-dom";

const InventoryPanel = ({ data, dark }) => {
  const navigate = useNavigate();

  const safeData = data || [];

  return (
    <div
      className={`p-5 rounded-2xl border shadow-lg ${
        dark
          ? "bg-gray-900 border-gray-800 text-white"
          : "bg-white border-gray-200 text-black"
      }`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-base">
          Inventory Manager
        </h3>

        <button
          onClick={() => navigate("/inventory")}
          className="text-xs px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700"
        >
          View All
        </button>
      </div>
      </div>
  );
};

export default InventoryPanel;