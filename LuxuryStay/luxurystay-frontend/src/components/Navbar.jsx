import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const links = [
    { to: "/", label: "Home" },
    { to: "/rooms", label: "Rooms" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  if (user) {
    if (user.role === 'admin') {
      links.push({ to: "/admin", label: "Admin" });
    } else if (user.role === 'guest') {
      links.push({ to: "/dashboard", label: "My Stay" });
    } else {
      links.push({ to: "/staff", label: "Staff" });
    }
  }

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 0.5s ease, backdrop-filter 0.5s ease, border-color 0.5s ease",
        background: scrolled || menuOpen ? "var(--color-obsidian-900)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(20px)" : "none",
        borderBottom: (scrolled || menuOpen) ? "1px solid rgba(201,169,110,0.15)" : "1px solid transparent",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 2rem",
          height: "72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.35rem",
            fontWeight: 400,
            color: "var(--color-ivory-100)",
            letterSpacing: "0.15em",
            textDecoration: "none",
            textTransform: "uppercase",
            zIndex: 101,
          }}
        >
          Luxury<span style={{ color: "var(--color-gold-500)" }}>Stay</span>
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            padding: "8px",
            zIndex: 101,
            cursor: "pointer",
          }}
          className="mobile-toggle"
        >
          <div style={{ width: "24px", height: "2px", background: "var(--color-gold-500)", marginBottom: "6px", transform: menuOpen ? "rotate(45deg) translateY(6px)" : "none", transition: "0.3s" }} />
          <div style={{ width: "24px", height: "2px", background: "var(--color-gold-500)", marginBottom: "6px", opacity: menuOpen ? 0 : 1, transition: "0.3s" }} />
          <div style={{ width: "24px", height: "2px", background: "var(--color-gold-500)", transform: menuOpen ? "rotate(-45deg) translateY(-6px)" : "none", transition: "0.3s" }} />
        </button>

        {/* Nav Links */}
        <nav
          className={`nav-menu ${menuOpen ? "active" : ""}`}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2.5rem",
          }}
        >
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setMenuOpen(false)}
              style={({ isActive }) => ({
                fontFamily: "var(--font-body)",
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                textDecoration: "none",
                color: isActive ? "var(--color-gold-500)" : "var(--color-ivory-200)",
                borderBottom: isActive ? "1px solid var(--color-gold-500)" : "1px solid transparent",
                paddingBottom: "2px",
                transition: "color 0.3s, border-color 0.3s",
              })}
            >
              {label}
            </NavLink>
          ))}

          {user ? (
            <div className="user-profile" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <span style={{ fontSize: "0.75rem", letterSpacing: "0.1em", color: "var(--color-ivory-300)", textTransform: "uppercase" }}>{user.name}</span>
              <button onClick={handleLogout} style={{ fontSize: "0.7rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-gold-500)", background: "none", border: "1px solid var(--color-gold-500)", padding: "6px 16px", cursor: "pointer", transition: "background 0.3s" }}>Logout</button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <Link to="/auth" onClick={() => setMenuOpen(false)} style={{ fontSize: "0.7rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-obsidian-900)", background: "var(--color-gold-500)", padding: "8px 20px", textDecoration: "none", fontWeight: 500 }}>Reserve</Link>
            </div>
          )}
        </nav>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-toggle { display: block !important; }
          .nav-menu {
            position: fixed;
            top: 0;
            right: -100%;
            width: 80%;
            height: 100vh;
            background: var(--color-obsidian-900);
            flex-direction: column;
            justify-content: center;
            transition: 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            padding: 4rem 2rem !important;
            border-left: 1px solid rgba(201,169,110,0.1);
          }
          .nav-menu.active { right: 0; }
          .nav-menu a { font-size: 1.2rem !important; width: 100%; text-align: left; }
          .user-profile { flex-direction: column; align-items: flex-start !important; width: 100%; margin-top: 1rem; }
        }
      `}</style>
    </header>
  );
}
