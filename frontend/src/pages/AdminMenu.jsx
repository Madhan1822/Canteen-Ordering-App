import { useEffect, useState } from "react";
import { fetchMenu, addMenuItem, updateMenuItem, deleteMenuItem } from "../services/api";

const CATEGORIES = ["Rice", "Snacks", "Drinks", "Desserts", "Meals", "Other"];
const EMPTY_FORM = { name: "", price: "", category: "Snacks", description: "", image: "", available: true };

const AdminMenu = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = () =>
    fetchMenu()
      .then((res) => setItems(res.data))
      .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const showSuccess = (msg) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(""), 3000);
  };

  const handleChange = (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const payload = { ...form, price: parseFloat(form.price) };
      if (editingId) {
        await updateMenuItem(editingId, payload);
        showSuccess("Item updated.");
      } else {
        await addMenuItem(payload);
        showSuccess("Item added.");
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save item.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setForm({
      name: item.name,
      price: item.price,
      category: item.category,
      description: item.description || "",
      image: item.image || "",
      available: item.available,
    });
    setEditingId(item._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item from the menu?")) return;
    try {
      await deleteMenuItem(id);
      showSuccess("Item deleted.");
      load();
    } catch {
      setError("Failed to delete item.");
    }
  };

  const handleCancel = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setError("");
  };

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;

  return (
    <>
      <h1 className="page-title">🍴 Manage Menu</h1>

      {/* Add / Edit form */}
      <div className="form-card" style={{ marginBottom: 28 }}>
        <h3 style={{ marginBottom: 16, fontSize: "1rem", fontWeight: 700 }}>
          {editingId ? "✏️ Edit Item" : "➕ Add New Item"}
        </h3>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Item name *</label>
              <input className="form-control" name="name" value={form.name} onChange={handleChange} required placeholder="e.g. Veg Biryani" />
            </div>
            <div className="form-group">
              <label className="form-label">Price (₹) *</label>
              <input className="form-control" name="price" type="number" min="0" step="0.5" value={form.price} onChange={handleChange} required placeholder="60" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-control" name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Image URL</label>
              <input className="form-control" name="image" value={form.image} onChange={handleChange} placeholder="https://…" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <input className="form-control" name="description" value={form.description} onChange={handleChange} placeholder="Brief description (optional)" />
          </div>
          <div className="form-group" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" id="available" name="available" checked={form.available} onChange={handleChange} style={{ width: "auto" }} />
            <label htmlFor="available" className="form-label" style={{ margin: 0 }}>Available for ordering</label>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving…" : editingId ? "Update Item" : "Add Item"}
            </button>
            {editingId && (
              <button type="button" className="btn btn-outline" onClick={handleCancel}>Cancel</button>
            )}
          </div>
        </form>
      </div>

      {/* Items table */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id}>
                  <td>
                    <img
                      src={item.image || "/no-image.png"}
                      alt={item.name}
                      style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 8 }}
                      onError={(e) => { e.target.src = "/no-image.png"; }}
                    />
                  </td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{item.name}</div>
                    {item.description && <div style={{ fontSize: "0.78rem", color: "var(--gray-500)" }}>{item.description}</div>}
                  </td>
                  <td>{item.category}</td>
                  <td style={{ fontWeight: 700 }}>₹{item.price}</td>
                  <td>
                    <span className={`status-badge ${item.available ? "status-Ready" : "status-Cancelled"}`}>
                      {item.available ? "Available" : "Unavailable"}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="btn btn-outline btn-sm" onClick={() => handleEdit(item)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item._id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default AdminMenu;
