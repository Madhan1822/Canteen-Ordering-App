import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const FEATURES = [
  { icon: "🍽️", title: "Browse Menu", desc: "Explore a variety of freshly prepared canteen meals" },
  { icon: "🛒", title: "Easy Ordering", desc: "Add to cart and place orders in seconds" },
  { icon: "📊", title: "Live Status", desc: "Track your order from Pending to Ready in real time" },
  { icon: "🔒", title: "Secure Login", desc: "Role-based access for students and canteen staff" },
];

const Home = () => {
  const { user } = useAuth();

  return (
    <>
      <div className="home-hero">
        <img src="/kct-logo.png" alt="KCT" />
        <h1>Welcome to KCT Canteen</h1>
        <p>Your campus food ordering system — quick, simple, and cashless.</p>

        <div className="home-actions">
          {!user ? (
            <>
              <Link to="/register" className="btn btn-primary btn-lg">Get Started</Link>
              <Link to="/login" className="btn btn-outline btn-lg">Sign In</Link>
            </>
          ) : user.role === "user" ? (
            <>
              <Link to="/menu" className="btn btn-primary btn-lg">Browse Menu</Link>
              <Link to="/my-orders" className="btn btn-outline btn-lg">My Orders</Link>
            </>
          ) : (
            <>
              <Link to="/admin/orders" className="btn btn-primary btn-lg">Manage Orders</Link>
              <Link to="/admin/stats" className="btn btn-outline btn-lg">View Stats</Link>
            </>
          )}
        </div>
      </div>

      <div className="features-grid">
        {FEATURES.map((f) => (
          <div className="feature-card" key={f.title}>
            <div className="icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Home;
