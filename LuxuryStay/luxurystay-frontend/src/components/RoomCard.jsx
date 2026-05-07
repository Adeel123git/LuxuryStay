import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RoomCard({ room }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          toggleActions: "play none none none"
        },
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out"
      });
    }, cardRef);
    return () => ctx.revert();
  }, []);

  const badgeColors = {
    "Most Popular": { bg: "rgba(201,169,110,0.15)", color: "var(--color-gold-400)", border: "rgba(201,169,110,0.3)" },
    "Exclusive":    { bg: "rgba(255,255,255,0.06)", color: "var(--color-ivory-200)", border: "rgba(255,255,255,0.15)" },
    "Ultimate":     { bg: "rgba(201,169,110,0.25)", color: "var(--color-gold-300)", border: "rgba(201,169,110,0.5)" },
    "Staff Pick":   { bg: "rgba(255,255,255,0.06)", color: "var(--color-ivory-200)", border: "rgba(255,255,255,0.15)" },
    "Wellness":     { bg: "rgba(201,169,110,0.1)", color: "var(--color-gold-300)", border: "rgba(201,169,110,0.4)" },
  };

  return (
    <Link
      to={`/rooms/${room._id || room.id}`}
      style={{ textDecoration: "none", display: "block" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      ref={cardRef}
    >
      <article
        style={{
          background: "var(--color-obsidian-700)",
          border: `1px solid ${hovered ? "rgba(201,169,110,0.3)" : "rgba(255,255,255,0.06)"}`,
          transition: "border-color 0.4s, transform 0.4s",
          transform: hovered ? "translateY(-4px)" : "translateY(0)",
          overflow: "hidden",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Image */}
        <div style={{ position: "relative", overflow: "hidden", aspectRatio: "3 / 2", flexShrink: 0 }}>
          <img
            src={room.images?.[0] || "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000&q=80"}
            alt={room.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.7s ease",
              transform: hovered ? "scale(1.06)" : "scale(1)",
              display: "block",
            }}
          />
          {/* Category badge */}
          <span
            style={{
              position: "absolute",
              top: "1rem",
              left: "1rem",
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              background: "rgba(8,8,8,0.7)",
              color: "var(--color-gold-400)",
              padding: "4px 10px",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(201,169,110,0.25)",
            }}
          >
            {room.category}
          </span>
          {/* Special badge */}
          {room.badge && (
            <span
              style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                fontSize: "0.6rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                background: badgeColors[room.badge]?.bg,
                color: badgeColors[room.badge]?.color,
                border: `1px solid ${badgeColors[room.badge]?.border}`,
                padding: "4px 10px",
              }}
            >
              {room.badge}
            </span>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.6rem" }}>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.4rem",
                  fontWeight: 400,
                  color: "var(--color-ivory-100)",
                  margin: 0,
                }}
              >
                {room.name}
              </h3>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.2rem",
                  color: "var(--color-gold-500)",
                }}
              >
                ${room.price.toLocaleString()}
                <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-body)", color: "var(--color-ivory-300)", marginLeft: "4px" }}>/night</span>
              </span>
            </div>

            <p
              style={{
                fontSize: "0.8rem",
                color: "var(--color-ivory-300)",
                lineHeight: 1.7,
                margin: "0 0 1.2rem",
                letterSpacing: "0.02em",
              }}
            >
              {room.shortDescription}
            </p>
          </div>

          {/* Stats row */}
          <div
            style={{
              display: "flex",
              gap: "1.2rem",
              flexWrap: "wrap",
              paddingTop: "1rem",
              borderTop: "1px solid rgba(255,255,255,0.06)",
              fontSize: "0.7rem",
              letterSpacing: "0.08em",
              color: "var(--color-ivory-300)",
            }}
          >
            {[
              { label: "Size", value: `${room.size || 0} m²` },
              { label: "Guests", value: room.guests || 2 },
              { label: "View", value: room.view || "Garden View" },
            ].map(({ label, value }) => (
              <div key={label}>
                <span style={{ color: "var(--color-gold-600)", textTransform: "uppercase", fontSize: "0.6rem" }}>{label}</span>
                <br />
                <span>{value}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div
            style={{
              marginTop: "1.2rem",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "0.7rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: hovered ? "var(--color-gold-400)" : "var(--color-ivory-300)",
              transition: "color 0.3s",
            }}
          >
            View Room
            <span style={{ fontSize: "1rem", lineHeight: 1, marginTop: "-1px" }}>→</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
