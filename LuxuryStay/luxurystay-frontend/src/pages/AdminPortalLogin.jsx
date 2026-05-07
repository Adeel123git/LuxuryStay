import { useState, useId } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Field({ id, label, type = "text", value, onChange, placeholder, required = true }) {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === "password" ? (showPassword ? "text" : "password") : type;

  return (
    <div style={{ marginBottom: "1.5rem" }}>
      <label
        htmlFor={id}
        style={{
          display: "block",
          fontSize: "0.65rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: focused ? "var(--color-gold-500)" : "var(--color-ivory-400)",
          marginBottom: "8px",
          fontWeight: 600,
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
            background: "rgba(255,255,255,0.03)",
            border: `1px solid ${focused ? "rgba(201,169,110,0.4)" : "rgba(255,255,255,0.08)"}`,
            borderBottom: `1px solid ${focused ? "var(--color-gold-500)" : "rgba(201,169,110,0.15)"}`,
            color: "var(--color-ivory-100)",
            padding: "14px 16px",
            paddingRight: type === "password" ? "44px" : "16px",
            fontSize: "0.9rem",
            letterSpacing: "0.03em",
            fontFamily: "var(--font-body)",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            outline: "none",
            borderRadius: "2px",
          }}
        />
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "14px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "transparent",
              border: "none",
              color: focused ? "var(--color-gold-500)" : "var(--color-ivory-400)",
              cursor: "pointer",
              padding: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "color 0.3s",
              zIndex: 10,
            }}
          >
            {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

export default function AdminPortalLogin() {
  const uid = useId();
  const { adminLogin } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [masterKey, setMasterKey] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await adminLogin(email, password, masterKey);
    if (result.ok) {
      navigate("/admin");
    } else {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: "100svh", 
      background: "var(--color-obsidian-950)", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center",
      padding: "2rem",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Background Decorative Elements */}
      <div style={{ 
        position: "absolute", 
        top: "-10%", 
        right: "-5%", 
        width: "40vw", 
        height: "40vw", 
        background: "radial-gradient(circle, rgba(201,169,110,0.03) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />
      <div style={{ 
        position: "absolute", 
        bottom: "-10%", 
        left: "-5%", 
        width: "30vw", 
        height: "30vw", 
        background: "radial-gradient(circle, rgba(201,169,110,0.02) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      <div style={{ width: "100%", maxWidth: "440px", zIndex: 1, animation: "fadeIn 0.8s ease-out" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <Link
            to="/"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.6rem",
              fontWeight: 400,
              color: "var(--color-ivory-100)",
              letterSpacing: "0.2em",
              textDecoration: "none",
              textTransform: "uppercase",
            }}
          >
            Luxury<span style={{ color: "var(--color-gold-500)" }}>Stay</span>
          </Link>
          <div style={{ 
            height: "1px", 
            width: "40px", 
            background: "var(--color-gold-500)", 
            margin: "1rem auto 0.5rem",
            opacity: 0.6
          }} />
          <p style={{ 
            fontSize: "0.65rem", 
            letterSpacing: "0.3em", 
            textTransform: "uppercase", 
            color: "var(--color-gold-400)",
            margin: 0,
            fontWeight: 500
          }}>
            Administrative Portal
          </p>
        </div>

        <div style={{ 
          background: "rgba(255,255,255,0.015)", 
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(201,169,110,0.1)",
          padding: "3rem",
          borderRadius: "4px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.5)"
        }}>
          <h2 style={{ 
            fontFamily: "var(--font-display)", 
            fontSize: "1.5rem", 
            color: "var(--color-ivory-100)", 
            margin: "0 0 1.5rem",
            fontWeight: 400,
            textAlign: "center"
          }}>
            Secure Access Required
          </h2>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
            <Field 
              id={`${uid}-email`} 
              label="Admin Email" 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="admin@luxurystay.com" 
            />
            <Field 
              id={`${uid}-pass`} 
              label="Secret Password" 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="••••••••" 
            />
            <Field 
              id={`${uid}-key`} 
              label="Master Key Override" 
              type="password" 
              value={masterKey} 
              onChange={(e) => setMasterKey(e.target.value)} 
              placeholder="System Master Key" 
            />

            {error && (
              <div style={{ 
                fontSize: "0.75rem", 
                color: "#ff8a80", 
                margin: "0 0 1.5rem", 
                letterSpacing: "0.03em", 
                padding: "12px", 
                background: "rgba(229,115,115,0.05)", 
                border: "1px solid rgba(229,115,115,0.15)",
                textAlign: "center"
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: "1rem",
                background: loading ? "var(--color-gold-700)" : "var(--color-gold-500)",
                color: "var(--color-obsidian-950)",
                border: "none",
                padding: "16px",
                fontSize: "0.75rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                fontWeight: 600,
                cursor: loading ? "wait" : "pointer",
                fontFamily: "var(--font-body)",
                width: "100%",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                borderRadius: "2px",
                boxShadow: loading ? "none" : "0 8px 20px rgba(201,169,110,0.15)"
              }}
              onMouseEnter={(e) => {
                if(!loading) {
                  e.currentTarget.style.background = "var(--color-gold-400)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }
              }}
              onMouseLeave={(e) => {
                if(!loading) {
                  e.currentTarget.style.background = "var(--color-gold-500)";
                  e.currentTarget.style.transform = "translateY(0)";
                }
              }}
            >
              {loading ? "Authenticating…" : "Unlock Portal"}
            </button>
          </form>
        </div>

        <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
          <Link
            to="/"
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--color-ivory-500)",
              textDecoration: "none",
              transition: "color 0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "var(--color-gold-500)")}
            onMouseLeave={(e) => (e.target.style.color = "var(--color-ivory-500)")}
          >
            Return to Guest Services
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
