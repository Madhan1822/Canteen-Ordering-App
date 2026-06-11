import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { fetchMyOrders, cancelOrder } from "../services/api";

const fmt = (d) =>
  new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

const UserOrdersPage = () => {
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState(location.state?.success ? "✅ Order placed successfully!" : "");

  const load = () =>
    fetchMyOrders()
      .then((res) => setOrders(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (successMsg) {
      const t = setTimeout(() => setSuccessMsg(""), 4000);
      return () => clearTimeout(t);
    }
  }, [successMsg]);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this order?")) return;
    try {
      await cancelOrder(id);
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Could not cancel order.");
    }
  };

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;

  return (
    <>
      <h1 className="page-title">📦 My Orders</h1>

      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      {orders.length === 0 ? (
        <div className="empty-state">
          <div className="icon">📭</div>
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order._id}>
              <div className="order-header">
                <div>
                  <div className="order-id">Order #{order._id.slice(-8).toUpperCase()}</div>
                  <div className="order-date">{fmt(order.createdAt)}</div>
                </div>
                <span className={`status-badge status-${order.status}`}>{order.status}</span>
              </div>

              <div className="order-items">
                {order.items.map((item, i) => (
                  <div key={i}>
                    • {item.menuItem?.name || "Item removed"} × {item.qty}
                    {item.priceAtOrder && (
                      <span style={{ color: "var(--gray-500)", marginLeft: 8 }}>
                        ₹{item.priceAtOrder * item.qty}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {order.note && (
                <div style={{ marginTop: 8, fontSize: "0.8rem", color: "var(--gray-500)" }}>
                  📝 {order.note}
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                <div className="order-total">Total: ₹{order.totalAmount}</div>
                {order.status === "Pending" && (
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleCancel(order._id)}
                  >
                    Cancel Order
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default UserOrdersPage;
