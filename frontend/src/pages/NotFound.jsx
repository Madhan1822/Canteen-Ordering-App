import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="empty-state" style={{ paddingTop: 80 }}>
    <div className="icon">404</div>
    <p style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: 8 }}>Page not found</p>
    <p style={{ marginBottom: 24 }}>The page you're looking for doesn't exist.</p>
    <Link to="/" className="btn btn-primary">Go home</Link>
  </div>
);

export default NotFound;
