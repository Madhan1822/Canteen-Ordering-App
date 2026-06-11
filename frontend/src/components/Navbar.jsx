import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const close = () => setOpen(false);
  const isActive = (path) => (pathname === path ? "nav-link active" : "nav-link");

  const handleLogout = () => {
    logout();
    close();
    navigate("/login");
  };

  return (
    <nav className="navbar" style={{ position: "relative" }}>
      <Link to="/" className="navbar-brand" onClick={close}>
        <img src="/kct-logo.png" alt="" />
        <span>KCT Canteen</span>
      </Link>

      <button
        className="burger-btn"
        onClick={() => setOpen((p) => !p)}
        aria-label="Toggle menu"
      >
        {open ? "✕" : "☰"}
      </button>

      <div className={`nav-links${open ? " open" : ""}`}>
        <Link className={isActive("/")} to="/" onClick={close}>Home</Link>

        {user?.role === "user" && (
          <>
            <Link className={isActive("/menu")} to="/menu" onClick={close}>Menu</Link>
            <Link className={isActive("/my-orders")} to="/my-orders" onClick={close}>My Orders</Link>
            <Link className={isActive("/cart")} to="/cart" onClick={close}>Cart</Link>
          </>
        )}

        {user?.role === "admin" && (
          <>
            <Link className={isActive("/admin/orders")} to="/admin/orders" onClick={close}>Orders</Link>
            <Link className={isActive("/admin/menu")} to="/admin/menu" onClick={close}>Manage Menu</Link>
            <Link className={isActive("/admin/stats")} to="/admin/stats" onClick={close}>Stats</Link>
          </>
        )}

        {!user ? (
          <>
            <Link className={isActive("/login")} to="/login" onClick={close}>Login</Link>
            <Link className={isActive("/register")} to="/register" onClick={close}>Register</Link>
          </>
        ) : (
          <>
            <Link className={isActive("/profile")} to="/profile" onClick={close}>
              <span className="nav-user">👤 {user.name}</span>
            </Link>
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
