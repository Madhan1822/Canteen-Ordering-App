import { useLocation, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { placeOrder } from "../services/api";

const CartPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [cart, setCart] = useState(location.state?.cart || []);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const total = cart.reduce((s, c) => s + c.menuItem.price * c.qty, 0);

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((c) => c.menuItem._id === id ? { ...c, qty: c.qty + delta } : c)
        .filter((c) => c.qty > 0)
    );
  };

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;
    setError("");
    setLoading(true);
    try {
      await placeOrder({
        items: cart.map((c) => ({ menuItem: c.menuItem._id, qty: c.qty })),
        note,
      });
      navigate("/my-orders", { state: { success: true } });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <div className="empty-state">
          <div className="icon">🛒</div>
          <p>Your cart is empty.</p>
          <br />
          <Link to="/menu" className="btn btn-primary">Browse Menu</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1 className="page-title">🛒 Your Cart</h1>

      {error && <div className="alert alert-error">{error}</div>}

      {/* Cart items */}
      {cart.map((item) => (
        <div className="cart-item" key={item.menuItem._id}>
          <img
            className="cart-item-img"
            src={item.menuItem.image || "/no-image.png"}
            alt={item.menuItem.name}
            onError={(e) => { e.target.src = "/no-image.png"; }}
          />
          <div className="cart-item-info">
            <div className="cart-item-name">{item.menuItem.name}</div>
            <div className="cart-item-price">₹{item.menuItem.price} each</div>
          </div>
          <div className="qty-ctrl">
            <button onClick={() => updateQty(item.menuItem._id, -1)}>−</button>
            <span>{item.qty}</span>
            <button onClick={() => updateQty(item.menuItem._id, 1)}>+</button>
          </div>
          <div className="cart-item-subtotal">₹{item.menuItem.price * item.qty}</div>
        </div>
      ))}

      {/* Summary */}
      <div className="cart-summary" style={{ marginTop: 16 }}>
        <div style={{ marginBottom: 14 }}>
          <label className="form-label">Special instructions (optional)</label>
          <textarea
            className="form-control"
            rows={2}
            placeholder="E.g. less spicy, no onion…"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            style={{ resize: "vertical" }}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <span className="cart-total">Total</span>
          <span className="cart-total" style={{ color: "var(--primary)" }}>₹{total}</span>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link to="/menu" className="btn btn-outline" style={{ flex: 1 }}>← Back to Menu</Link>
          <button
            className="btn btn-primary"
            style={{ flex: 2 }}
            onClick={handlePlaceOrder}
            disabled={loading}
          >
            {loading ? "Placing order…" : `Place Order — ₹${total}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
