import { useState, useEffect } from "react";
import axios from "axios";
import { rooms as dummyRooms, categories } from "../data/rooms"; 
import RoomCard from "../components/RoomCard";

// ── Page header ───────────────────────────────────────────────────────────────
function PageHeader() {
  return (
    <section
      style={{
        paddingTop: "9rem",
        paddingBottom: "4rem",
        background: "var(--color-obsidian-700)",
        borderBottom: "1px solid rgba(201,169,110,0.1)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(90deg, rgba(201,169,110,0.03) 0px, rgba(201,169,110,0.03) 1px, transparent 1px, transparent 120px)", backgroundSize: "120px 100%" }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <p style={{ fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: "var(--color-gold-500)", marginBottom: "1rem", fontWeight: 500 }}>
          Our Collection
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 5vw, 4.2rem)", fontWeight: 400, color: "var(--color-ivory-100)", margin: "0 0 1.2rem" }}>
          Rooms & Suites
        </h1>
        <p style={{ fontSize: "0.88rem", color: "var(--color-ivory-300)", maxWidth: "480px", margin: "0 auto", lineHeight: 1.8, letterSpacing: "0.03em" }}>
          Every accommodation at LuxuryStay is a world unto itself — thoughtfully designed to reflect the highest standards of luxury and comfort.
        </p>
      </div>
    </section>
  );
}

// ── Filter bar ────────────────────────────────────────────────────────────────
function FilterBar({ activeCategory, onCategory, sortOrder, onSort, maxPrice, onMaxPrice }) {
  return (
    <div style={{ background: "var(--color-obsidian-700)", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "0 2rem", position: "sticky", top: "72px", zIndex: 50 }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", height: "56px" }}>
        <div style={{ display: "flex", gap: "4px" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategory(cat)}
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                background: activeCategory === cat ? "var(--color-gold-500)" : "transparent",
                color: activeCategory === cat ? "var(--color-obsidian-900)" : "var(--color-ivory-300)",
                border: `1px solid ${activeCategory === cat ? "var(--color-gold-500)" : "rgba(255,255,255,0.1)"}`,
                padding: "5px 14px",
                cursor: "pointer",
                fontWeight: activeCategory === cat ? 500 : 300,
                transition: "all 0.25s",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-ivory-300)" }}>Sort by</span>
          <select
            value={sortOrder}
            onChange={(e) => onSort(e.target.value)}
            style={{
              background: "var(--color-obsidian-700)",
              color: "var(--color-ivory-100)",
              border: "1px solid rgba(255,255,255,0.1)",
              padding: "4px 28px 4px 10px",
              fontSize: "0.72rem",
              letterSpacing: "0.05em",
              cursor: "pointer",
              appearance: "none",
              backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23c9a96e'/%3E%3C/svg%3E\")",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 8px center",
            }}
          >
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="size">Size</option>
          </select>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-ivory-300)" }}>Max Price: ${maxPrice}</span>
          <input 
            type="range" 
            min="200" 
            max="10000" 
            step="100" 
            value={maxPrice} 
            onChange={(e) => onMaxPrice(Number(e.target.value))}
            style={{ accentColor: "var(--color-gold-500)", cursor: "pointer" }}
          />
        </div>
      </div>
    </div>
  );
}

// ── Results ───────────────────────────────────────────────────────────────────
function RoomGrid({ filtered }) {
  if (filtered.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "8rem 2rem" }}>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", color: "var(--color-ivory-300)", marginBottom: "0.8rem" }}>No rooms found</p>
        <p style={{ fontSize: "0.8rem", color: "var(--color-ivory-300)", letterSpacing: "0.05em" }}>Try adjusting your filters.</p>
      </div>
    );
  }
  return (
    <div className="grid-cols-responsive">
      {filtered.map((r) => <RoomCard key={r._id || r.id} room={r} />)}
    </div>
  );
}

export default function Rooms() {
  const [roomsList, setRoomsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [maxPrice, setMaxPrice] = useState(10000);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await axios.get("/rooms");
        if (res.data.rooms && res.data.rooms.length > 0) {
          setRoomsList(res.data.rooms);
        } else {
          setRoomsList(dummyRooms);
        }
      } catch (err) {
        setRoomsList(dummyRooms);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  const filtered = roomsList
    .filter((r) => activeCategory === "All" || r.category === activeCategory)
    .filter((r) => r.price <= maxPrice)
    .sort((a, b) => {
      if (sortOrder === "price-asc")  return a.price - b.price;
      if (sortOrder === "price-desc") return b.price - a.price;
      if (sortOrder === "size")       return b.size - a.size;
      return 0;
    });

  if (loading) return <div className="p-32 text-center text-ivory-300">Loading Collection...</div>;

  return (
    <>
      <PageHeader />
      <FilterBar
        activeCategory={activeCategory}
        onCategory={setActiveCategory}
        sortOrder={sortOrder}
        onSort={setSortOrder}
        maxPrice={maxPrice}
        onMaxPrice={setMaxPrice}
      />
      <section style={{ padding: "4rem 2rem 7rem", maxWidth: "1280px", margin: "0 auto" }}>
        {/* Result count */}
        <p
          style={{
            fontSize: "0.72rem",
            letterSpacing: "0.1em",
            color: "var(--color-ivory-300)",
            marginBottom: "2rem",
            textTransform: "uppercase",
          }}
        >
          Showing{" "}
          <span style={{ color: "var(--color-gold-500)", fontWeight: 500 }}>{filtered.length}</span>{" "}
          {filtered.length === 1 ? "room" : "rooms"}
          {activeCategory !== "All" && ` in ${activeCategory}`}
        </p>
        <RoomGrid filtered={filtered} />
      </section>
    </>
  );
}
