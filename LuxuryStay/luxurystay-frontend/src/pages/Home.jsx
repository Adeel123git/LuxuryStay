import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { rooms as dummyRooms } from "../data/rooms";
import RoomCard from "../components/RoomCard";

gsap.registerPlugin(ScrollTrigger);

// ── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const heroRef   = useRef(null);
  const eyeRef    = useRef(null);
  const line1Ref  = useRef(null);
  const line2Ref  = useRef(null);
  const line3Ref  = useRef(null);
  const subRef    = useRef(null);
  const ctaRef    = useRef(null);
  const divRef    = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(eyeRef.current, { opacity: 0, y: 12, duration: 0.8, delay: 0.2 })
        .from(divRef.current, { scaleX: 0, duration: 0.6 }, "-=0.4")
        .from([line1Ref.current, line2Ref.current, line3Ref.current], {
          opacity: 0, y: 40, stagger: 0.12, duration: 0.9,
        }, "-=0.3")
        .from(subRef.current,  { opacity: 0, y: 16, duration: 0.7 }, "-=0.4")
        .from(ctaRef.current,  { opacity: 0, y: 12, duration: 0.6 }, "-=0.4")
        .from(scrollRef.current, { opacity: 0, duration: 0.6 }, "-=0.2");

      // Subtle parallax on hero bg
      gsap.to(".hero-bg", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      style={{
        position: "relative",
        height: "100svh",
        minHeight: "680px",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* BG image */}
      <div
        className="hero-bg"
        style={{
          position: "absolute",
          inset: "-15% 0 -15% 0",
          backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=60')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Overlay */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(8,8,8,0.82) 0%, rgba(8,8,8,0.55) 60%, rgba(8,8,8,0.4) 100%)" }} />
      {/* Gold vertical accent */}
      <div style={{ position: "absolute", left: "6%", top: "20%", bottom: "20%", width: "1px", background: "linear-gradient(to bottom, transparent, rgba(201,169,110,0.5), transparent)" }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, padding: "0 6%", maxWidth: "860px" }}>
        <p
          ref={eyeRef}
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "var(--color-gold-500)",
            marginBottom: "1.2rem",
            fontWeight: 500,
          }}
        >
          Est. 1968 — A Legacy of Luxury
        </p>

        <div ref={divRef} style={{ width: "40px", height: "1px", background: "var(--color-gold-600)", marginBottom: "1.5rem" }} />

        <h1 style={{ margin: 0, padding: 0 }}>
          <span
            ref={line1Ref}
            style={{
              display: "block",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.8rem, 7vw, 6rem)",
              fontWeight: 300,
              color: "var(--color-ivory-50)",
              lineHeight: 1.05,
              fontStyle: "italic",
            }}
          >
            Where Every Moment
          </span>
          <span
            ref={line2Ref}
            style={{
              display: "block",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.8rem, 7vw, 6rem)",
              fontWeight: 400,
              color: "var(--color-ivory-50)",
              lineHeight: 1.05,
            }}
          >
            Becomes a
          </span>
          <span
            ref={line3Ref}
            style={{
              display: "block",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.8rem, 7vw, 6rem)",
              fontWeight: 400,
              color: "var(--color-gold-500)",
              lineHeight: 1.05,
            }}
          >
            Memory Forever.
          </span>
        </h1>

        <p
          ref={subRef}
          style={{
            fontSize: "0.9rem",
            color: "var(--color-ivory-200)",
            lineHeight: 1.8,
            maxWidth: "440px",
            marginTop: "1.8rem",
            letterSpacing: "0.04em",
            fontWeight: 300,
          }}
        >
          Nestled between sea and sky, LuxuryStay HMS offers curated experiences for those who expect nothing less than exceptional.
        </p>

        <div ref={ctaRef} style={{ display: "flex", gap: "1rem", marginTop: "2.5rem" }}>
          <Link
            to="/rooms"
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              background: "var(--color-gold-500)",
              color: "var(--color-obsidian-900)",
              padding: "14px 32px",
              textDecoration: "none",
              fontWeight: 600,
              transition: "background 0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.background = "var(--color-gold-400)")}
            onMouseLeave={(e) => (e.target.style.background = "var(--color-gold-500)")}
          >
            Explore Rooms
          </Link>
          <Link
            to="/about"
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              background: "transparent",
              color: "var(--color-ivory-100)",
              padding: "14px 32px",
              textDecoration: "none",
              border: "1px solid rgba(242,235,224,0.3)",
              transition: "border-color 0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(201,169,110,0.5)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(242,235,224,0.3)")}
          >
            Our Story
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span style={{ fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(242,235,224,0.4)" }}>Scroll</span>
        <div
          style={{
            width: "1px",
            height: "48px",
            background: "linear-gradient(to bottom, rgba(201,169,110,0.6), transparent)",
            animation: "scrollPulse 2s ease-in-out infinite",
          }}
        />
        <style>{`@keyframes scrollPulse { 0%,100%{opacity:0.4;} 50%{opacity:1;} }`}</style>
      </div>
    </section>
  );
}

// ── Stats bar ─────────────────────────────────────────────────────────────────
function StatsBar() {
  const stats = [
    { value: "56", label: "Years of Excellence" },
    { value: "22", label: "Award-Winning Suites" },
    { value: "4", label: "World-Class Restaurants" },
    { value: "98%", label: "Guest Satisfaction" },
  ];
  return (
    <div style={{ background: "var(--color-gold-600)", padding: "2rem" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", textAlign: "center" }}>
        {stats.map(({ value, label }) => (
          <div key={label} style={{ borderRight: "1px solid rgba(8,8,8,0.2)" }}>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "2.4rem", color: "var(--color-obsidian-900)", margin: "0 0 4px", fontWeight: 300 }}>{value}</p>
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(8,8,8,0.65)", margin: 0 }}>{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Section heading ───────────────────────────────────────────────────────────
function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
      <p style={{ fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--color-gold-500)", marginBottom: "0.8rem", fontWeight: 500 }}>{eyebrow}</p>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,4vw,3rem)", color: "var(--color-ivory-100)", margin: "0 0 1rem" }}>{title}</h2>
      {subtitle && <p style={{ fontSize: "0.85rem", color: "var(--color-ivory-300)", maxWidth: "520px", margin: "0 auto", lineHeight: 1.8, letterSpacing: "0.03em" }}>{subtitle}</p>}
    </div>
  );
}

// ── Featured rooms ────────────────────────────────────────────────────────────
function FeaturedRooms() {
  const [roomsList, setRoomsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await axios.get("/rooms");
        if (res.data.rooms && res.data.rooms.length > 0) {
          setRoomsList(res.data.rooms.slice(0, 3));
        } else {
          setRoomsList(dummyRooms.slice(0, 3));
        }
      } catch (err) {
        setRoomsList(dummyRooms.slice(0, 3));
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  if (loading) return null;

  return (
    <section style={{ padding: "7rem 2rem", maxWidth: "1280px", margin: "0 auto" }}>
      <SectionHeading eyebrow="Accommodations" title="Curated for the Exceptional" subtitle="From intimate studios to the sky-high penthouse, each space is designed to surpass expectation." />
      <div className="grid-cols-responsive">
        {roomsList.map((r) => <RoomCard key={r._id || r.id} room={r} />)}
      </div>
      <div style={{ textAlign: "center", marginTop: "3rem" }}>
        <Link
          to="/rooms"
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--color-gold-500)",
            textDecoration: "none",
            border: "1px solid rgba(201,169,110,0.35)",
            padding: "12px 32px",
            display: "inline-block",
            transition: "background 0.3s, border-color 0.3s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(201,169,110,0.08)"; e.currentTarget.style.borderColor = "var(--color-gold-500)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(201,169,110,0.35)"; }}
        >
          View All Rooms
        </Link>
      </div>
    </section>
  );
}

// ── Amenities ─────────────────────────────────────────────────────────────────
function Amenities() {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);
  const items = [
    { icon: "◈", label: "Michelin-Star Dining" },
    { icon: "◎", label: "Aqua Spa & Wellness" },
    { icon: "◇", label: "Infinity Pool" },
    { icon: "◉", label: "Rooftop Bar" },
    { icon: "◈", label: "Valet & Chauffeur" },
    { icon: "◎", label: "Art Concierge" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(itemsRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ background: "var(--color-obsidian-700)", padding: "6rem 2rem", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <SectionHeading eyebrow="Hotel Amenities" title="The Art of Refined Living" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "1px", background: "rgba(255,255,255,0.05)" }}>
          {items.map(({ icon, label }, i) => (
            <div
              key={label}
              ref={el => itemsRef.current[i] = el}
              style={{
                background: "var(--color-obsidian-700)",
                padding: "2.5rem 1.5rem",
                textAlign: "center",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-obsidian-600)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--color-obsidian-700)")}
            >
              <div style={{ fontSize: "1.6rem", color: "var(--color-gold-500)", marginBottom: "1rem" }}>{icon}</div>
              <p style={{ fontSize: "0.75rem", letterSpacing: "0.1em", color: "var(--color-ivory-200)", margin: 0, lineHeight: 1.5 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ──────────────────────────────────────────────────────────────
function Testimonials() {
  const quotes = [
    { text: "LuxuryStay redefined what a hotel stay can be. The penthouse was nothing short of a private universe.", author: "A. Vandermoor", origin: "Amsterdam" },
    { text: "From the moment I arrived, every detail had been considered. The staff remember your name, your preferences, your dreams.", author: "S. Okonkwo", origin: "Lagos" },
    { text: "I have stayed in over forty luxury hotels worldwide. LuxuryStay remains unmatched in grace.", author: "C. Beaumont", origin: "Paris" },
  ];
  return (
    <section style={{ padding: "7rem 2rem", maxWidth: "1280px", margin: "0 auto" }}>
      <SectionHeading eyebrow="Guest Voices" title="Stories of the Extraordinary" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2rem" }}>
        {quotes.map(({ text, author, origin }) => (
          <div
            key={author}
            style={{
              padding: "2.5rem",
              border: "1px solid rgba(255,255,255,0.06)",
              background: "var(--color-obsidian-700)",
              position: "relative",
            }}
          >
            <span style={{ fontFamily: "var(--font-display)", fontSize: "5rem", color: "rgba(201,169,110,0.15)", position: "absolute", top: "0.5rem", left: "1.5rem", lineHeight: 1 }}>"</span>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontStyle: "italic", color: "var(--color-ivory-100)", lineHeight: 1.7, marginBottom: "1.5rem", position: "relative", zIndex: 1 }}>
              {text}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ width: "32px", height: "1px", background: "var(--color-gold-600)" }} />
              <p style={{ fontSize: "0.72rem", letterSpacing: "0.1em", color: "var(--color-gold-400)", margin: 0 }}>
                {author} <span style={{ color: "var(--color-ivory-300)" }}>· {origin}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── CTA banner ────────────────────────────────────────────────────────────────
function CTABanner() {
  return (
    <section style={{ position: "relative", overflow: "hidden", padding: "8rem 2rem", textAlign: "center" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&q=60')", backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(8,8,8,0.78)" }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <p style={{ fontSize: "0.65rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--color-gold-500)", marginBottom: "1.2rem" }}>Limited Availability</p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem,5vw,3.8rem)", color: "var(--color-ivory-100)", margin: "0 0 1.5rem" }}>
          Begin Your LuxuryStay Story
        </h2>
        <p style={{ fontSize: "0.9rem", color: "var(--color-ivory-300)", maxWidth: "440px", margin: "0 auto 2.5rem", lineHeight: 1.8, letterSpacing: "0.03em" }}>
          Reserve your stay and let us craft an experience tailored entirely to you.
        </p>
        <Link
          to="/rooms"
          style={{
            fontSize: "0.72rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            background: "var(--color-gold-500)",
            color: "var(--color-obsidian-900)",
            padding: "16px 40px",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Reserve a Room
        </Link>
      </div>
    </section>
  );
}

// ── Page export ───────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <FeaturedRooms />
      <Amenities />
      <Testimonials />
      <CTABanner />
    </>
  );
}
