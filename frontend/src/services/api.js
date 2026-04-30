import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000",
});

// Chat Query
export const sendQuery = async (query) => {
  try {
    const res = await API.post("/ask", { query });
    return res.data.response;
  } catch (error) {
    console.error("Query API error:", error);
    return "Something went wrong while fetching response.";
  }
};

// Analytics Data (for chart)
export const getMedicineAnalytics = async () => {
  try {
    const res = await API.get("/api/medicines");
    return res.data;
  } catch (error) {
    console.error("Analytics API error:", error);
    return [];
  }
};

export const addMedicine = (data) =>
  API.post("/api/add-medicine", data);

export const updateStock = (data) =>
  API.post("/api/update-stock", data);

export const deleteMedicine = (data) =>
  API.post("/api/delete-medicine", data);

export const updateMedicine = async (data) => {
  const res = await API.post("/api/update-medicine", data);
  return res.data;
};