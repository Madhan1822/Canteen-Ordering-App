import { useEffect, useState, useCallback } from "react";
import { fetchAllOrders, updateOrderStatus } from "../services/api";

const STATUSES = ["Pending", "Preparing", "Ready", "Completed", "Cancelled"];

const fmt = (d) =>
  new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  const load = useCallback(() => {
    setLoading(true);
    fetchAllOrders()
      .then((res) => setOrders(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
    // Auto-refresh every 30 seconds for live feel
    const interval = setInterval(load, 30000);
    return () => clearInterval(interval);
  }, [load]);

  const handleStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      setOrders((prev) =>
        prev.map((o) => (o._id === id ? { ...o, status } : o))
      );
    } catch {
      alert("Failed to update status.");
    }
  };

  const displayed = filter === "All" ? orders : orders.filter((o) => o.status === filter);

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
        <h1 className="page-title" style={{ margin: 0 }}>📋 All Orders</h1>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["All", ...STATUSES].map((s) => (
            <button
              key={s}
              className={`btn btn-sm ${filter === s ? "btn-primary" : "btn-outline"}`}
              onClick={() => setFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 12, fontSize: "0.875rem", color: "var(--gray-500)" }}>
        {displayed.length} order{displayed.length !== 1 ? "s" : ""} shown · Auto-refreshes every 30s
      </div>

      {displayed.length === 0 ? (
        <div className="empty-state">
          <div className="icon">📭</div>
          <p>No orders found.</p>
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Time</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {displayed.map((order) => (
                  <tr key={order._id}>
                    <td style={{ fontFamily: "monospace", fontSize: "0.8rem" }}>
                      #{order._id.slice(-8).toUpperCase()}
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{order.user?.name || "—"}</div>
                      <div style={{ fontSize: "0.78rem", color: "var(--gray-500)" }}>{order.user?.email}</div>
                    </td>
                    <td>
                      {order.items.map((item, i) => (
                        <div key={i} style={{ fontSize: "0.85rem" }}>
                          {item.menuItem?.name || "Removed"} × {item.qty}
                        </div>
                      ))}
                      {order.note && (
                        <div style={{ fontSize: "0.78rem", color: "var(--gray-500)", marginTop: 4 }}>
                          📝 {order.note}
                        </div>
                      )}
                    </td>
                    <td style={{ fontWeight: 700 }}>₹{order.totalAmount}</td>
                    <td>
                      <span className={`status-badge status-${order.status}`}>{order.status}</span>
                    </td>
                    <td style={{ fontSize: "0.8rem" }}>{fmt(order.createdAt)}</td>
                    <td>
                      {order.status !== "Completed" && order.status !== "Cancelled" && (
                        <select
                          className="form-control"
                          style={{ minWidth: 130, padding: "6px 8px", fontSize: "0.8rem" }}
                          value={order.status}
                          onChange={(e) => handleStatus(order._id, e.target.value)}
                        >
                          {STATUSES.filter((s) => s !== "Cancelled").map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminOrders;
