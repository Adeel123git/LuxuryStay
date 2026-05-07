import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { rooms as dummyRooms } from "../data/rooms";
import RoomCard from "../components/RoomCard";
import { useAuth } from "../context/AuthContext";

// ── Image gallery ─────────────────────────────────────────────────────────────
function Gallery({ images, name }) {
  const [active, setActive] = useState(0);
  return (
    <div style={{ position: "relative" }}>
      {/* Main image */}
      <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", background: "var(--color-obsidian-700)" }}>
        <img
          src={images[active]}
          alt={name}
          style={{ width: "100%", height: "100%", objectFit: "cover", transition: "opacity 0.4s" }}
        />
      </div>
      {/* Thumbnails */}
      <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              flex: 1,
              aspectRatio: "3/2",
              overflow: "hidden",
              cursor: "pointer",
              border: `2px solid ${active === i ? "var(--color-gold-500)" : "transparent"}`,
              padding: 0,
              background: "none",
              transition: "border-color 0.3s",
            }}
          >
            <img src={img} alt={`${name} view ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: active === i ? 1 : 0.55, transition: "opacity 0.3s" }} />
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Amenity pill ──────────────────────────────────────────────────────────────
function AmenityPill({ label }) {
  return (
    <span
      style={{
        fontSize: "0.7rem",
        letterSpacing: "0.08em",
        color: "var(--color-ivory-200)",
        background: "var(--color-obsidian-600)",
        border: "1px solid rgba(255,255,255,0.07)",
        padding: "5px 12px",
        display: "inline-block",
      }}
    >
      {label}
    </span>
  );
}

// ── Booking widget ────────────────────────────────────────────────────────────
function BookingWidget({ room }) {
  const { user } = useAuth();
  const navigate  = useNavigate();

  const today = new Date().toISOString().split("T")[0];
  const [checkIn,  setCheckIn]  = useState(today);
  const [checkOut, setCheckOut] = useState(() => {
    const d = new Date(); d.setDate(d.getDate() + 2); return d.toISOString().split("T")[0];
  });
  const [guests, setGuests] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const nights = Math.max(
    1,
    Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))
  );
  const subtotal = room.price * nights;
  const tax      = Math.round(subtotal * 0.12);
  const total    = subtotal + tax;

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleReserve = async () => {
    if (!user) { navigate("/auth"); return; }
    setLoading(true);
    setErrorMsg("");
    try {
      await axios.post("/bookings", {
        roomId: room._id || room.id,
        checkIn,
        checkOut,
        guests
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Failed to submit reservation.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    background: "var(--color-obsidian-700)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "var(--color-ivory-100)",
    padding: "10px 12px",
    fontSize: "0.8rem",
    letterSpacing: "0.03em",
    appearance: "none",
    colorScheme: "dark",
  };

  const labelStyle = {
    fontSize: "0.6rem",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "var(--color-gold-500)",
    display: "block",
    marginBottom: "6px",
    fontWeight: 500,
  };

  if (submitted) {
    return (
      <div style={{ padding: "2rem", border: "1px solid rgba(201,169,110,0.3)", background: "rgba(201,169,110,0.05)", textAlign: "center" }}>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", color: "var(--color-ivory-100)", marginBottom: "0.5rem" }}>Reservation Requested</p>
        <p style={{ fontSize: "0.8rem", color: "var(--color-ivory-300)", lineHeight: 1.7 }}>Thank you, {user.name}. Our concierge team will confirm your booking within 2 hours.</p>
        <div style={{ width: "40px", height: "1px", background: "var(--color-gold-500)", margin: "1.5rem auto 0" }} />
      </div>
    );
  }

  return (
    <div style={{ border: "1px solid rgba(255,255,255,0.08)", background: "var(--color-obsidian-800)", padding: "1.8rem" }}>
      {/* Price header */}
      <div style={{ marginBottom: "1.5rem", paddingBottom: "1.2rem", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--color-gold-500)" }}>${room.price.toLocaleString()}</span>
        <span style={{ fontSize: "0.75rem", color: "var(--color-ivory-300)", marginLeft: "6px", letterSpacing: "0.05em" }}>/ night</span>
      </div>

      {/* Dates */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "10px" }}>
        <div>
          <label style={labelStyle}>Check-in</label>
          <input type="date" value={checkIn} min={today} onChange={(e) => setCheckIn(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Check-out</label>
          <input type="date" value={checkOut} min={checkIn} onChange={(e) => setCheckOut(e.target.value)} style={inputStyle} />
        </div>
      </div>

      {/* Guests */}
      <div style={{ marginBottom: "1.5rem" }}>
        <label style={labelStyle}>Guests</label>
        <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} style={{ ...inputStyle, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23c9a96e'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 10px center" }}>
          {Array.from({ length: room.guests }, (_, i) => (
            <option key={i + 1} value={i + 1}>{i + 1} Guest{i > 0 ? "s" : ""}</option>
          ))}
        </select>
      </div>

      {/* Price breakdown */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "1.2rem", marginBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "8px" }}>
        {[
          { label: `$${room.price.toLocaleString()} × ${nights} night${nights !== 1 ? "s" : ""}`, value: `$${subtotal.toLocaleString()}` },
          { label: "Taxes & fees (12%)", value: `$${tax.toLocaleString()}` },
        ].map(({ label, value }) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--color-ivory-300)" }}>
            <span>{label}</span><span>{value}</span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", color: "var(--color-ivory-100)", fontWeight: 500, borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "8px", marginTop: "4px" }}>
          <span>Total</span>
          <span style={{ color: "var(--color-gold-400)" }}>${total.toLocaleString()}</span>
        </div>
      </div>

      {/* CTA */}
      {errorMsg && <p style={{ color: "var(--color-gold-500)", fontSize: "0.75rem", marginBottom: "10px", textAlign: "center" }}>{errorMsg}</p>}
      <button
        onClick={handleReserve}
        disabled={loading}
        style={{
          width: "100%",
          background: loading ? "var(--color-obsidian-600)" : "var(--color-gold-500)",
          color: loading ? "var(--color-ivory-300)" : "var(--color-obsidian-900)",
          border: "none",
          padding: "14px",
          fontSize: "0.72rem",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          fontWeight: 600,
          cursor: loading ? "not-allowed" : "pointer",
          fontFamily: "var(--font-body)",
          transition: "background 0.3s",
        }}
        onMouseEnter={(e) => !loading && (e.target.style.background = "var(--color-gold-400)")}
        onMouseLeave={(e) => !loading && (e.target.style.background = "var(--color-gold-500)")}
      >
        {loading ? "Processing..." : (user ? "Reserve Now" : "Sign In to Reserve")}
      </button>
      <p style={{ fontSize: "0.68rem", color: "var(--color-ivory-300)", textAlign: "center", marginTop: "10px", letterSpacing: "0.04em" }}>Free cancellation up to 48 hours before arrival.</p>
    </div>
  );
}

// ── Page export ───────────────────────────────────────────────────────────────
export default function RoomDetail() {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await axios.get(`/rooms/${id}`);
        if (res.data.room) {
          setRoom(res.data.room);
        } else {
          setRoom(dummyRooms.find((r) => r.id === id || r._id === id));
        }
      } catch (err) {
        setRoom(dummyRooms.find((r) => r.id === id || r._id === id));
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", paddingTop: "72px" }}>
        <p style={{ color: "var(--color-ivory-300)" }}>Loading Room Details...</p>
      </div>
    );
  }

  if (!room) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: "72px" }}>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--color-ivory-200)", marginBottom: "1rem" }}>Room not found</p>
        <Link to="/rooms" style={{ fontSize: "0.75rem", color: "var(--color-gold-500)", letterSpacing: "0.2em", textTransform: "uppercase", textDecoration: "none" }}>← Back to Rooms</Link>
      </div>
    );
  }

  const similar = dummyRooms.filter((r) => r.id !== room.id && r._id !== room._id && r.category === room.category).slice(0, 3);
  const fallback = dummyRooms.filter((r) => r.id !== room.id && r._id !== room._id).slice(0, 3);
  const suggestions = similar.length ? similar : fallback;

  return (
    <>
      {/* Breadcrumb */}
      <div style={{ paddingTop: "88px", paddingBottom: "1.5rem", padding: "88px 2rem 1.5rem", maxWidth: "1280px", margin: "0 auto" }}>
        <nav style={{ display: "flex", gap: "8px", fontSize: "0.7rem", letterSpacing: "0.1em", color: "var(--color-ivory-300)", alignItems: "center" }}>
          <Link to="/" style={{ color: "inherit", textDecoration: "none", transition: "color 0.3s" }} onMouseEnter={(e) => (e.target.style.color = "var(--color-gold-500)")} onMouseLeave={(e) => (e.target.style.color = "var(--color-ivory-300)")}>Home</Link>
          <span style={{ color: "var(--color-gold-600)" }}>›</span>
          <Link to="/rooms" style={{ color: "inherit", textDecoration: "none", transition: "color 0.3s" }} onMouseEnter={(e) => (e.target.style.color = "var(--color-gold-500)")} onMouseLeave={(e) => (e.target.style.color = "var(--color-ivory-300)")}>Rooms</Link>
          <span style={{ color: "var(--color-gold-600)" }}>›</span>
          <span style={{ color: "var(--color-gold-400)" }}>{room.name}</span>
        </nav>
      </div>

      {/* Main content */}
      <div
        className="room-detail-grid"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 2rem 6rem",
          display: "grid",
          gridTemplateColumns: "1fr 380px",
          gap: "3rem",
          alignItems: "start",
        }}
      >
        <style>{`
          @media (max-width: 1024px) {
            .room-detail-grid { grid-template-columns: 1fr !important; }
            .suggestion-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
          @media (max-width: 640px) {
            .suggestion-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
        {/* Left column */}
        <div>
          <Gallery images={room.images} name={room.name} />

          {/* Room title & meta */}
          <div style={{ marginTop: "2.5rem", paddingBottom: "2rem", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.8rem" }}>
              <span style={{ fontSize: "0.62rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-gold-500)", border: "1px solid rgba(201,169,110,0.3)", padding: "3px 10px", fontWeight: 500 }}>{room.category}</span>
              {room.badge && <span style={{ fontSize: "0.62rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-ivory-300)" }}>{room.badge}</span>}
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--color-ivory-100)", margin: "0 0 0.6rem", fontWeight: 400 }}>{room.name}</h1>
            <p style={{ fontSize: "0.8rem", color: "var(--color-ivory-300)", letterSpacing: "0.05em" }}>{room.view} · Floor {room.floor} · {room.size} m² · Up to {room.guests} guests</p>
          </div>

          {/* Description */}
          <div style={{ padding: "2rem 0", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", color: "var(--color-ivory-100)", marginBottom: "1rem", fontWeight: 400 }}>About this room</h2>
            <p style={{ fontSize: "0.88rem", color: "var(--color-ivory-200)", lineHeight: 1.9, letterSpacing: "0.025em" }}>{room.description}</p>
          </div>

          {/* Highlights */}
          <div style={{ padding: "2rem 0", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", color: "var(--color-ivory-100)", marginBottom: "1.2rem", fontWeight: 400 }}>Signature Highlights</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {room.highlights.map((h) => (
                <div key={h} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "20px", height: "1px", background: "var(--color-gold-600)", flexShrink: 0 }} />
                  <span style={{ fontSize: "0.82rem", color: "var(--color-ivory-200)", letterSpacing: "0.03em" }}>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div style={{ padding: "2rem 0" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", color: "var(--color-ivory-100)", marginBottom: "1.2rem", fontWeight: 400 }}>Amenities</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {room.amenities.map((a) => <AmenityPill key={a} label={a} />)}
            </div>
          </div>
        </div>

        {/* Right column — sticky booking widget */}
        <div style={{ position: "sticky", top: "88px" }}>
          <BookingWidget room={room} />
          {/* Concierge note */}
          <div style={{ marginTop: "1rem", padding: "1.2rem", border: "1px solid rgba(201,169,110,0.12)", background: "rgba(201,169,110,0.03)", textAlign: "center" }}>
            <p style={{ fontSize: "0.72rem", color: "var(--color-ivory-300)", letterSpacing: "0.04em", lineHeight: 1.7, margin: 0 }}>
              Prefer a personal touch?{" "}
              <Link to="/about#contact" style={{ color: "var(--color-gold-500)", textDecoration: "none" }}>Contact our concierge</Link>{" "}
              for bespoke arrangements.
            </p>
          </div>
        </div>
      </div>

      {/* Similar rooms */}
      {suggestions.length > 0 && (
        <section style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "5rem 2rem", background: "var(--color-obsidian-800)" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <p style={{ fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--color-gold-500)", marginBottom: "0.8rem", fontWeight: 500 }}>You may also like</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--color-ivory-100)", margin: 0, fontWeight: 400 }}>Similar Accommodations</h2>
            </div>
            <div className="suggestion-grid" style={{ display: "grid", gridTemplateColumns: `repeat(${suggestions.length}, 1fr)`, gap: "1.5rem" }}>
              {suggestions.map((r) => <RoomCard key={r.id} room={r} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
