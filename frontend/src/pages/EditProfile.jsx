import { useState, useEffect } from "react";
import { getProfile, updateProfile } from "../services/api";
import { useAuth } from "../context/AuthContext";

const EditProfilePage = () => {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ name: "", phone: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getProfile()
      .then((res) => setForm({ name: res.data.name, phone: res.data.phone || "" }))
      .catch(() => setError("Failed to load profile."))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const { data } = await updateProfile(form);
      // Update stored user name
      login({ ...user, name: data.user.name });
      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;

  return (
    <div style={{ maxWidth: 480, margin: "0 auto" }}>
      <h1 className="page-title">👤 Edit Profile</h1>

      <div className="form-card">
        <div style={{ marginBottom: 16, padding: "12px 16px", background: "var(--gray-100)", borderRadius: 8 }}>
          <div style={{ fontSize: "0.8rem", color: "var(--gray-500)" }}>Email (cannot be changed)</div>
          <div style={{ fontWeight: 600 }}>{user?.email}</div>
        </div>

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full name</label>
            <input
              className="form-control"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Phone number</label>
            <input
              className="form-control"
              type="tel"
              placeholder="e.g. 9876543210"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={saving}>
            {saving ? "Saving…" : "Save changes"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfilePage;
