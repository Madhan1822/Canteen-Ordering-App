import { useEffect, useState } from "react";
import { fetchAdminStats } from "../services/api";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";

const STATUS_COLORS = {
  Pending: "#ffc107",
  Preparing: "#0d6efd",
  Ready: "#198754",
  Completed: "#6c757d",
  Cancelled: "#dc3545",
};

const AdminStats = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminStats()
      .then((res) => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;
  if (!stats) return <div className="alert alert-error">Failed to load statistics.</div>;

  const pieData = Object.entries(stats.statusBreakdown || {}).map(([name, value]) => ({
    name, value,
  }));

  const barData = Object.entries(stats.statusBreakdown || {}).map(([name, value]) => ({
    name, count: value,
  }));

  return (
    <>
      <h1 className="page-title">📊 Dashboard Statistics</h1>

      {/* KPI cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-val">{stats.totalOrders}</div>
          <div className="stat-label">Total Orders</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">{stats.totalUsers}</div>
          <div className="stat-label">Registered Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">₹{stats.totalRevenue?.toLocaleString("en-IN")}</div>
          <div className="stat-label">Total Revenue</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">{stats.statusBreakdown?.Pending || 0}</div>
          <div className="stat-label">Pending Orders</div>
        </div>
      </div>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, flexWrap: "wrap" }}>
        {/* Bar chart */}
        <div className="card">
          <h3 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: 16 }}>Orders by Status</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-200)" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill="var(--primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="card">
          <h3 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: 16 }}>Order Distribution</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {pieData.map((entry) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.name] || "#8884d8"} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Status breakdown table */}
      <div className="card" style={{ marginTop: 20 }}>
        <h3 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: 14 }}>Status Breakdown</h3>
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr><th>Status</th><th>Count</th><th>Share</th></tr>
            </thead>
            <tbody>
              {Object.entries(stats.statusBreakdown || {}).map(([s, c]) => (
                <tr key={s}>
                  <td><span className={`status-badge status-${s}`}>{s}</span></td>
                  <td>{c}</td>
                  <td>{stats.totalOrders ? Math.round((c / stats.totalOrders) * 100) : 0}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default AdminStats;
