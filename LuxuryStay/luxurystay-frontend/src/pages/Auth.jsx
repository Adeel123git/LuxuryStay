import { useState, useId } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ── Shared field ──────────────────────────────────────────────────────────────
function Field({ id, label, type = "text", value, onChange, placeholder, required = true }) {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === "password" ? (showPassword ? "text" : "password") : type;

  return (
    <div>
      <label
        htmlFor={id}
        style={{
          display: "block",
          fontSize: "0.6rem",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: focused ? "var(--color-gold-500)" : "var(--color-ivory-300)",
          marginBottom: "6px",
          fontWeight: 500,
          transition: "color 0.3s",
        }}
      >
        {label}
      </label>
      <div style={{ position: "relative" }}>
        <input
          id={id}
          type={inputType}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${focused ? "rgba(201,169,110,0.5)" : "rgba(255,255,255,0.1)"}`,
            borderBottom: `1px solid ${focused ? "var(--color-gold-500)" : "rgba(201,169,110,0.2)"}`,
            color: "var(--color-ivory-100)",
            padding: "12px 14px",
            paddingRight: type === "password" ? "40px" : "14px",
            fontSize: "0.88rem",
            letterSpacing: "0.02em",
            fontFamily: "var(--font-body)",
            transition: "border-color 0.3s",
          }}
        />
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "transparent",
              border: "none",
              color: focused ? "var(--color-gold-500)" : "var(--color-ivory-300)",
              cursor: "auto",
              padding: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "color 0.3s",
              zIndex: 10,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-gold-400)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = focused ? "var(--color-gold-500)" : "var(--color-ivory-300)")}
          >
            {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

// ── Login form ────────────────────────────────────────────────────────────────
function LoginForm({ onSwitch }) {
  const uid = useId();
  const { login }    = useAuth();
  const navigate     = useNavigate();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await login(email, password);
    if (result.ok) {
      // Check role after login to redirect appropriately
      const storedUser = JSON.parse(localStorage.getItem("ls_user"));
      if (storedUser?.role === 'admin') {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } else {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
      <Field id={`${uid}-email`} label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" />
      <Field id={`${uid}-pass`} label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />

      {error && (
        <p style={{ fontSize: "0.76rem", color: "#e57373", margin: 0, letterSpacing: "0.03em", padding: "8px 12px", background: "rgba(229,115,115,0.08)", border: "1px solid rgba(229,115,115,0.2)" }}>
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        style={{
          marginTop: "0.5rem",
          background: loading ? "var(--color-gold-700)" : "var(--color-gold-500)",
          color: "var(--color-obsidian-900)",
          border: "none",
          padding: "14px",
          fontSize: "0.72rem",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          fontWeight: 600,
          cursor: loading ? "wait" : "pointer",
          fontFamily: "var(--font-body)",
          width: "100%",
          transition: "background 0.3s",
        }}
      >
        {loading ? "Signing In…" : "Sign In"}
      </button>

      <p style={{ fontSize: "0.78rem", color: "var(--color-ivory-300)", textAlign: "center", margin: 0, letterSpacing: "0.02em" }}>
        Don't have an account?{" "}
        <button type="button" onClick={onSwitch} style={{ background: "none", border: "none", color: "var(--color-gold-500)", cursor: "pointer", fontFamily: "var(--font-body)", fontSize: "0.78rem", padding: 0, letterSpacing: "0.02em", textDecoration: "underline" }}>
          Create one
        </button>
      </p>
    </form>
  );
}

// ── Signup form ───────────────────────────────────────────────────────────────
function SignupForm({ onSwitch }) {
  const uid = useId();
  const { signup }   = useAuth();
  const navigate     = useNavigate();
  const [name, setName]         = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm]   = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) { setError("Passwords do not match!"); return; }
    setLoading(true);
    const result = await signup(name, email, password);
    if (result.ok) {
      navigate("/");
    } else {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
      <Field id={`${uid}-name`} label="Full Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
      <Field id={`${uid}-email`} label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <Field id={`${uid}-pass`} label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 6 characters" />
        <Field id={`${uid}-confirm`} label="Confirm" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat password" />
      </div>

      {error && (
        <p style={{ fontSize: "0.76rem", color: "#e57373", margin: 0, letterSpacing: "0.03em", padding: "8px 12px", background: "rgba(229,115,115,0.08)", border: "1px solid rgba(229,115,115,0.2)" }}>
          {error}
        </p>
      )}

      <p style={{ fontSize: "0.72rem", color: "var(--color-ivory-300)", margin: 0, lineHeight: 1.7, letterSpacing: "0.02em" }}>
        By creating an account you agree to our{" "}
        <a href="#" style={{ color: "var(--color-gold-500)", textDecoration: "none" }}>Privacy Policy</a>{" "}
        and{" "}
        <a href="#" style={{ color: "var(--color-gold-500)", textDecoration: "none" }}>Terms of Use</a>.
      </p>

      <button
        type="submit"
        disabled={loading}
        style={{
          background: loading ? "var(--color-gold-700)" : "var(--color-gold-500)",
          color: "var(--color-obsidian-900)",
          border: "none",
          padding: "14px",
          fontSize: "0.72rem",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          fontWeight: 600,
          cursor: loading ? "wait" : "pointer",
          fontFamily: "var(--font-body)",
          width: "100%",
          transition: "background 0.3s",
        }}
      >
        {loading ? "Creating Account…" : "Create Account"}
      </button>

      <p style={{ fontSize: "0.78rem", color: "var(--color-ivory-300)", textAlign: "center", margin: 0, letterSpacing: "0.02em" }}>
        Already have an account?{" "}
        <button type="button" onClick={onSwitch} style={{ background: "none", border: "none", color: "var(--color-gold-500)", cursor: "pointer", fontFamily: "var(--font-body)", fontSize: "0.78rem", padding: 0, letterSpacing: "0.02em", textDecoration: "underline" }}>
          Sign in
        </button>
      </p>
    </form>
  );
}

// ── Page export ───────────────────────────────────────────────────────────────
export default function Auth() {
  const [mode, setMode] = useState("login"); // "login" | "signup"

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "100svh" }}>
      {/* Left — ambient image panel */}
      <div style={{ position: "relative", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1000&q=60"
          alt="LuxuryStay room"
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.6)" }}
        />
        {/* Overlay gradient */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(8,8,8,0.5) 0%, rgba(8,8,8,0.2) 100%)" }} />
        {/* Branding */}
        <div style={{ position: "absolute", top: "2.5rem", left: "2.5rem" }}>
          <Link
            to="/"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.4rem",
              fontWeight: 400,
              color: "var(--color-ivory-100)",
              letterSpacing: "0.15em",
              textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            Luxury<span style={{ color: "var(--color-gold-500)" }}>Stay</span>
          </Link>
        </div>
        {/* Bottom quote */}
        <div style={{ position: "absolute", bottom: "3rem", left: "2.5rem", right: "2.5rem" }}>
          <div style={{ width: "32px", height: "1px", background: "var(--color-gold-500)", marginBottom: "1rem" }} />
          <p style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontStyle: "italic", color: "var(--color-ivory-100)", lineHeight: 1.6, margin: "0 0 0.8rem" }}>
            "Every return to LuxuryStay feels like coming home — except home has never felt this magnificent."
          </p>
          <p style={{ fontSize: "0.7rem", letterSpacing: "0.15em", color: "var(--color-gold-400)", textTransform: "uppercase", margin: 0 }}>— A. Fontaine, Paris</p>
        </div>
      </div>

      {/* Right — form panel */}
      <div
        style={{
          background: "var(--color-obsidian-900)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "4rem 3rem",
        }}
      >
        <div style={{ width: "100%", maxWidth: "400px" }}>
          {/* Mode toggle tabs */}
          <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.08)", marginBottom: "2.5rem" }}>
            {[["login", "Sign In"], ["signup", "Create Account"]].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setMode(key)}
                style={{
                  flex: 1,
                  background: "none",
                  border: "none",
                  borderBottom: `2px solid ${mode === key ? "var(--color-gold-500)" : "transparent"}`,
                  color: mode === key ? "var(--color-ivory-100)" : "var(--color-ivory-300)",
                  padding: "10px 0 12px",
                  fontSize: "0.72rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                  fontWeight: mode === key ? 500 : 300,
                  transition: "color 0.3s, border-color 0.3s",
                  marginBottom: "-1px",
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Heading */}
          <div style={{ marginBottom: "2rem" }}>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--color-ivory-100)", margin: "0 0 0.5rem", fontWeight: 400 }}>
              {mode === "login" ? "Welcome Back" : "Join LuxuryStay HMS"}
            </h1>
            <p style={{ fontSize: "0.8rem", color: "var(--color-ivory-300)", margin: 0, letterSpacing: "0.03em", lineHeight: 1.6 }}>
              {mode === "login"
                ? "Access your reservations and exclusive guest benefits."
                : "Create your guest profile to unlock personalised experiences."}
            </p>
          </div>

          {/* Form */}
          {mode === "login"
            ? <LoginForm  onSwitch={() => setMode("signup")} />
            : <SignupForm onSwitch={() => setMode("login")}  />}

          {/* Back link */}
          <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
            <Link
              to="/"
              style={{
                fontSize: "0.68rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--color-ivory-300)",
                textDecoration: "none",
                transition: "color 0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--color-gold-500)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--color-ivory-300)")}
            >
              ← Return to LuxuryStay
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
