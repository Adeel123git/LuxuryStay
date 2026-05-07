import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function AdminAccess() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name: registerForm.name,
        email: registerForm.email,
        password: registerForm.password,
        role: "admin",
      });

      setMessage("Admin account created! Login ho gaya...");
      login(res.data.user, res.data.token);
      setTimeout(() => navigate("/admin"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    background: "var(--color-obsidian-700)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderBottom: "1px solid rgba(201,169,110,0.25)",
    color: "var(--color-ivory-100)",
    padding: "12px 14px",
    fontSize: "0.85rem",
    letterSpacing: "0.02em",
    fontFamily: "var(--font-body)",
    marginBottom: "1rem",
    transition: "border-color 0.3s",
  };

  const labelStyle = {
    fontSize: "0.6rem",
    letterSpacing: "0.22em",
    textTransform: "uppercase",
    color: "var(--color-gold-500)",
    display: "block",
    marginBottom: "6px",
    fontWeight: 500,
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-obsidian-900)", paddingTop: "120px", paddingBottom: "2rem" }}>
      <div style={{ maxWidth: "500px", margin: "0 auto", padding: "2rem" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p style={{ fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--color-gold-500)", marginBottom: "1rem" }}>🔐 Admin Portal</p>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--color-ivory-100)", marginBottom: "0.5rem" }}>
            Admin Registration
          </h1>
          <p style={{ fontSize: "0.75rem", color: "var(--color-ivory-300)", margin: 0 }}>
            Create your admin account
          </p>
        </div>

        {/* Messages */}
        {error && (
          <div style={{ padding: "1rem", background: "rgba(220,38,38,0.1)", border: "1px solid rgba(220,38,38,0.3)", color: "#fca5a5", marginBottom: "1.5rem", fontSize: "0.8rem", borderRadius: "4px" }}>
            {error}
          </div>
        )}
        {message && (
          <div style={{ padding: "1rem", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", color: "#86efac", marginBottom: "1.5rem", fontSize: "0.8rem", borderRadius: "4px" }}>
            {message}
          </div>
        )}

        {/* Register Form */}
        <form onSubmit={handleRegister}>
          <div>
            <label style={labelStyle}>Admin Name</label>
            <input
              type="text"
              required
              placeholder="Your full name"
              value={registerForm.name}
              onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Admin Email</label>
            <input
              type="email"
              required
              placeholder="admin@luxurystay.com"
              value={registerForm.email}
              onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={registerForm.password}
              onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              background: loading ? "var(--color-gold-700)" : "var(--color-gold-500)",
              color: "var(--color-obsidian-900)",
              border: "none",
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              fontWeight: 600,
              cursor: loading ? "wait" : "pointer",
              transition: "background 0.3s",
            }}
          >
            {loading ? "Creating..." : "Create Admin Account"}
          </button>
        </form>

        <p style={{ textAlign: "center", fontSize: "0.7rem", color: "var(--color-ivory-400)", marginTop: "2rem", letterSpacing: "0.1em" }}>
          🔒 Admin-only registration portal
        </p>
      </div>
    </div>
  );
}

