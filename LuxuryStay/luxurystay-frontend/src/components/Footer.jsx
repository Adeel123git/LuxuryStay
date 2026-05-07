import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  const cols = [
    {
      heading: "Discover",
      links: [
        { to: "/rooms", label: "All Rooms" },
        { to: "/rooms/grand-suite", label: "Grand Suite" },
        { to: "/rooms/penthouse", label: "The Penthouse" },
        { to: "/rooms/pool-villa", label: "Pool Villa" },
      ],
    },
    {
      heading: "Hotel",
      links: [
        { to: "/about", label: "Our Story" },
        { to: "/about#team", label: "The Team" },
        { to: "/about#contact", label: "Contact" },
      ],
    },
    {
      heading: "Guest Services",
      links: [
        { to: "/auth", label: "Guest Portal" },
        { to: "/about#contact", label: "Concierge" },
        { to: "/about#contact", label: "Dining Reservations" },
        { to: "/about#contact", label: "Spa & Wellness" },
      ],
    },
  ];

  const dividerStyle = {
    display: "block",
    height: "1px",
    background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.3), transparent)",
    margin: "2.5rem 0",
  };

  return (
    <footer
      style={{
        background: "var(--color-obsidian-800)",
        borderTop: "1px solid rgba(201,169,110,0.12)",
        padding: "4rem 2rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Top row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "3rem",
            alignItems: "start",
          }}
        >
          {/* Brand */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.8rem",
                letterSpacing: "0.12em",
                color: "var(--color-ivory-100)",
                marginBottom: "1rem",
              }}
            >
              Luxury<span style={{ color: "var(--color-gold-500)" }}>Stay</span>
            </p>
            <p
              style={{
                fontSize: "0.8rem",
                color: "var(--color-ivory-300)",
                lineHeight: 1.8,
                maxWidth: "280px",
                letterSpacing: "0.03em",
              }}
            >
              Crafting extraordinary moments for the world's most discerning travellers since 1968. A member of The Leading Hotels of the World.
            </p>
            <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
              {["IG", "TW", "FB"].map((s) => (
                <button
                  key={s}
                  style={{
                    width: "32px",
                    height: "32px",
                    border: "1px solid rgba(201,169,110,0.3)",
                    background: "none",
                    color: "var(--color-gold-500)",
                    fontSize: "0.6rem",
                    letterSpacing: "0.1em",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "border-color 0.3s, background 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(201,169,110,0.1)";
                    e.currentTarget.style.borderColor = "var(--color-gold-500)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "none";
                    e.currentTarget.style.borderColor = "rgba(201,169,110,0.3)";
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map(({ heading, links }) => (
            <div key={heading}>
              <p
                style={{
                  fontSize: "0.65rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--color-gold-500)",
                  marginBottom: "1.2rem",
                  fontWeight: 500,
                }}
              >
                {heading}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.7rem" }}>
                {links.map(({ to, label }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      style={{
                        fontSize: "0.8rem",
                        color: "var(--color-ivory-300)",
                        textDecoration: "none",
                        letterSpacing: "0.04em",
                        transition: "color 0.3s",
                      }}
                      onMouseEnter={(e) => (e.target.style.color = "var(--color-gold-400)")}
                      onMouseLeave={(e) => (e.target.style.color = "var(--color-ivory-300)")}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <span style={dividerStyle} />

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "0.7rem",
            color: "rgba(242,235,224,0.35)",
            letterSpacing: "0.08em",
          }}
        >
          <span>© {year} LuxuryStay HMS. All rights reserved.</span>
          <span style={{ display: "flex", gap: "2rem" }}>
            <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Privacy Policy</a>
            <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Terms of Use</a>
            <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Cookie Settings</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
