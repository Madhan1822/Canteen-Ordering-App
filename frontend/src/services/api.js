import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const api = axios.create({ baseURL: BASE_URL });

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const stored = localStorage.getItem("user");
  if (stored) {
    const { token } = JSON.parse(stored);
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Auth ─────────────────────────────────────────────────────────────────────
export const loginUser = (data) => api.post("/login", data);
export const registerUser = (data) => api.post("/register", data);
export const getProfile = () => api.get("/profile");
export const updateProfile = (data) => api.put("/profile", data);

// ── Menu ─────────────────────────────────────────────────────────────────────
export const fetchMenu = () => api.get("/menu");
export const addMenuItem = (data) => api.post("/menu", data);
export const updateMenuItem = (id, data) => api.put(`/menu/${id}`, data);
export const deleteMenuItem = (id) => api.delete(`/menu/${id}`);

// ── Orders ───────────────────────────────────────────────────────────────────
export const fetchMyOrders = () => api.get("/orders");
export const placeOrder = (data) => api.post("/orders", data);
export const cancelOrder = (id) => api.patch(`/orders/${id}/cancel`);

// ── Admin ─────────────────────────────────────────────────────────────────────
export const fetchAllOrders = () => api.get("/admin/orders");
export const updateOrderStatus = (id, status) =>
  api.patch(`/admin/orders/${id}`, { status });
export const fetchAdminStats = () => api.get("/admin/stats");

export default api;
