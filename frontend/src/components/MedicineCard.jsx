const MedicineCard = ({ data, dark }) => {
  const inStock = data.stock?.toLowerCase().includes("yes");

  return (
    <div
      className={`p-5 rounded-2xl border shadow-md transition ${
        dark
          ? "bg-gray-900 border-gray-800 text-white"
          : "bg-white border-gray-300 text-black"
      }`}
    >
      {/* Title + Badge */}
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold">{data.name}</h3>

        <span
          className={`px-3 py-1 text-xs rounded-full font-medium ${
            inStock
              ? "bg-green-100 text-green-600"
              : "bg-red-100 text-red-600"
          }`}
        >
          {inStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      {/* Content */}
      <div className="space-y-2 text-sm">
        <p>
          <span className="font-medium">Use:</span> {data.use}
        </p>

        <p>
          <span className="font-medium">Alternative:</span>{" "}
          {data.alternative || "N/A"}
        </p>

        <p>
          <span className="font-medium">Dosage:</span>{" "}
          {data.dosage || "Consult doctor"}
        </p>
      </div>
    </div>
  );
};

export default MedicineCard;