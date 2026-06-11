import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { fetchMenu } from "../services/api";

const CATEGORIES = ["All", "Rice", "Snacks", "Drinks", "Desserts", "Meals", "Other"];

const MenuPage = () => {
  const navigate = useNavigate();
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const ITEMS_PER_PAGE = 8;

  useEffect(() => {
    fetchMenu()
      .then((res) => setMenu(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = menu.filter((item) => {
    if (!item.available) return false;
    if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (category !== "All" && item.category !== category) return false;
    if (priceRange) {
      const [min, max] = priceRange.split("-").map(Number);
      if (item.price < min || item.price > max) return false;
    }
    return true;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const getQty = (id) => cart.find((c) => c.menuItem._id === id)?.qty || 0;

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem._id === item._id);
      if (existing) return prev.map((c) => c.menuItem._id === item._id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { menuItem: item, qty: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((itemId) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem._id === itemId);
      if (!existing) return prev;
      if (existing.qty === 1) return prev.filter((c) => c.menuItem._id !== itemId);
      return prev.map((c) => c.menuItem._id === itemId ? { ...c, qty: c.qty - 1 } : c);
    });
  }, []);

  const totalItems = cart.reduce((s, c) => s + c.qty, 0);

  const handleFilterChange = (setter) => (e) => {
    setter(e.target.value);
    setCurrentPage(1);
  };

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;

  return (
    <>
      <h1 className="page-title">🍽️ Today's Menu</h1>

      {/* Filters */}
      <div className="filters-bar">
        <input
          className="form-control"
          type="text"
          placeholder="Search items…"
          value={search}
          onChange={handleFilterChange(setSearch)}
        />
        <select className="form-control" value={category} onChange={handleFilterChange(setCategory)}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="form-control" value={priceRange} onChange={handleFilterChange(setPriceRange)}>
          <option value="">All prices</option>
          <option value="0-50">Below ₹50</option>
          <option value="51-100">₹51 – ₹100</option>
          <option value="101-99999">Above ₹100</option>
        </select>
      </div>

      {/* Grid */}
      {paginated.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🔍</div>
          <p>No items match your filters.</p>
        </div>
      ) : (
        <div className="menu-grid">
          {paginated.map((item) => {
            const qty = getQty(item._id);
            return (
              <div className="menu-card" key={item._id}>
                <img
                  className="menu-card-img"
                  src={item.image || "/no-image.png"}
                  alt={item.name}
                  onError={(e) => { e.target.src = "/no-image.png"; }}
                />
                <div className="menu-card-body">
                  <div className="menu-card-category">{item.category}</div>
                  <div className="menu-card-name">{item.name}</div>
                  {item.description && <div className="menu-card-desc">{item.description}</div>}
                  <div className="menu-card-footer">
                    <span className="menu-card-price">₹{item.price}</span>
                    {qty === 0 ? (
                      <button className="btn btn-primary btn-sm" onClick={() => addToCart(item)}>
                        + Add
                      </button>
                    ) : (
                      <div className="qty-ctrl">
                        <button onClick={() => removeFromCart(item._id)}>−</button>
                        <span>{qty}</span>
                        <button onClick={() => addToCart(item)}>+</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={`page-btn${p === currentPage ? " active" : ""}`}
              onClick={() => setCurrentPage(p)}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Floating cart button */}
      {totalItems > 0 && (
        <div className="cart-float">
          <button
            className="cart-float-btn"
            onClick={() => navigate("/cart", { state: { cart } })}
          >
            🛒 View Cart <span className="cart-badge">{totalItems}</span>
          </button>
        </div>
      )}
    </>
  );
};

export default MenuPage;
