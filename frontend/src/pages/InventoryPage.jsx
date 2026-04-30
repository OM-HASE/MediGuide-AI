import { useEffect, useState } from "react";
import {
  getMedicineAnalytics,
  addMedicine,
  deleteMedicine,
  updateStock,
  updateMedicine,
} from "../services/api";

const InventoryPage = () => {
  const [data, setData] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  const [form, setForm] = useState({
    name: "",
    strength: "",
    use: "",
    alternative: "",
    dosage: "",
    stock: "Yes",
  });

  const fetchData = async () => {
    const res = await getMedicineAnalytics();
    setData(res);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    if (!form.name) return;

    await addMedicine(form);

    setForm({
      name: "",
      strength: "",
      use: "",
      alternative: "",
      dosage: "",
      stock: "Yes",
    });

    fetchData();
  };

  const handleDelete = async (name) => {
    await deleteMedicine({ name });
    fetchData();
  };

  const handleToggle = async (item) => {
    const stock = item.stock > 0 ? "No" : "Yes";
    await updateStock({ name: item.name, stock });
    fetchData();
  };

  // 🔥 START EDIT
  const startEdit = (item, index) => {
    setEditingIndex(index);
    setForm({
      name: item.name,
      strength: item.strength || "",
      use: item.use || "",
      alternative: item.alternative || "",
      dosage: item.dosage || "",
      stock: item.stock > 0 ? "Yes" : "No",
    });
  };

  // 🔥 SAVE EDIT
  const saveEdit = async (originalName) => {
    await updateMedicine({
      original_name: originalName,
      ...form,
    });

    setEditingIndex(null);
    fetchData();
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-6">
        Full Inventory Management
      </h1>

      {/* ADD FORM */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {["name","strength","use","alternative","dosage"].map((field) => (
          <input
            key={field}
            name={field}
            value={form[field]}
            onChange={handleChange}
            placeholder={field}
            className="border px-3 py-2 rounded"
          />
        ))}

        <select
          name="stock"
          value={form.stock}
          onChange={handleChange}
          className="border px-3 py-2 rounded"
        >
          <option value="Yes">Available</option>
          <option value="No">Out</option>
        </select>
      </div>

      <button
        onClick={handleAdd}
        className="mb-6 bg-blue-600 text-white px-6 py-2 rounded"
      >
        Add Medicine
      </button>

      {/* TABLE */}
      <div className="border rounded-lg overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-200">
            <tr>
              <th>Name</th>
              <th>Strength</th>
              <th>Use</th>
              <th>Alt</th>
              <th>Dosage</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, i) => (
              <tr key={i} className="border-t">

                {editingIndex === i ? (
                  <>
                    <td><input name="name" value={form.name} onChange={handleChange} /></td>
                    <td><input name="strength" value={form.strength} onChange={handleChange} /></td>
                    <td><input name="use" value={form.use} onChange={handleChange} /></td>
                    <td><input name="alternative" value={form.alternative} onChange={handleChange} /></td>
                    <td><input name="dosage" value={form.dosage} onChange={handleChange} /></td>
                    <td>
                      <select name="stock" value={form.stock} onChange={handleChange}>
                        <option value="Yes">Available</option>
                        <option value="No">Out</option>
                      </select>
                    </td>
                    <td>
                      <button onClick={() => saveEdit(item.name)} className="bg-green-500 text-white px-2 py-1 text-xs rounded">
                        Save
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{item.name}</td>
                    <td>{item.strength || "-"}</td>
                    <td>{item.use || "-"}</td>
                    <td>{item.alternative || "-"}</td>
                    <td>{item.dosage || "-"}</td>

                    <td>
                      <span className={`px-2 py-1 text-xs rounded ${
                        item.stock > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}>
                        {item.stock > 0 ? "Available" : "Out"}
                      </span>
                    </td>

                    <td className="space-x-2">
                      <button onClick={() => startEdit(item, i)} className="bg-blue-500 text-white px-2 py-1 text-xs rounded">
                        Edit
                      </button>

                      <button onClick={() => handleToggle(item)} className="bg-yellow-400 px-2 py-1 text-xs rounded">
                        Toggle
                      </button>

                      <button onClick={() => handleDelete(item.name)} className="bg-red-500 text-white px-2 py-1 text-xs rounded">
                        Delete
                      </button>
                    </td>
                  </>
                )}

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryPage;