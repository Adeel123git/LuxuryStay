import { useState, useId } from "react";
import axios from "axios";

// ── Hero ─────────────────────────────────────────────────────────────────────
function AboutHero() {
  return (
    <section style={{ position: "relative", paddingTop: "72px", overflow: "hidden" }}>
      <div style={{ position: "relative", height: "480px" }}>
        <img
          src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&q=60"
          alt="LuxuryStay exterior"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(8,8,8,0.3) 0%, rgba(8,8,8,0.75) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-end", padding: "3rem 4rem" }}>
          <div>
            <p style={{ fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--color-gold-500)", marginBottom: "0.8rem", fontWeight: 500 }}>Est. 1968</p>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem,6vw,4.5rem)", color: "var(--color-ivory-100)", margin: 0, fontWeight: 400 }}>
              Our Story
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Story ─────────────────────────────────────────────────────────────────────
function Story() {
  const paragraphs = [
    "LuxuryStay was born in 1968 from the vision of architect Elara Voss and her husband, diplomat Maxim Voss, who believed that a hotel could be more than lodging — it could be a work of art, a stage for human connection, and a sanctuary for the spirit.",
    "Carved into a clifftop overlooking the sea, the original building was a radical departure from the grand hotels of the era. Voss insisted on raw concrete, hand-fired ceramic tiles, and furnishings sourced entirely from living artisans. 'Beauty must be earned,' she wrote in her diary. 'It cannot be merely purchased.'",
    "Over five decades, LuxuryStay has grown from twelve rooms to over two hundred, through three generations of the Voss family, and through the cultural shifts of a changing world. The hotel has hosted heads of state, Nobel laureates, celebrated artists, and ordinary travellers who saved for a lifetime to visit. All are treated with the same standard: impeccable, unhurried, and deeply personal.",
    "Today, LuxuryStay stands as a member of The Leading Hotels of the World — an honour it has held continuously since 1981. We remain family-owned, independently operated, and entirely committed to the original dream: that each guest should leave more enriched than when they arrived.",
  ];

  return (
    <section style={{ padding: "6rem 2rem", maxWidth: "1280px", margin: "0 auto" }}>
      <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "5rem", alignItems: "start" }}>
        <style>{`
          @media (max-width: 1024px) {
            .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
            .values-grid { grid-template-columns: repeat(2, 1fr) !important; }
            .team-grid { grid-template-columns: repeat(2, 1fr) !important; }
            .contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          }
          @media (max-width: 640px) {
            .values-grid { grid-template-columns: 1fr !important; }
            .team-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
        {/* Left: image + award */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=60"
            alt="LuxuryStay lobby"
            style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", display: "block" }}
          />
          <div style={{ marginTop: "1.5rem", padding: "1.5rem", border: "1px solid rgba(201,169,110,0.2)", background: "rgba(201,169,110,0.04)", display: "flex", flexDirection: "column", gap: "4px" }}>
            <p style={{ fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-gold-500)", margin: 0, fontWeight: 500 }}>Recognition</p>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", color: "var(--color-ivory-100)", margin: 0 }}>Member, Leading Hotels of the World since 1981</p>
            <p style={{ fontSize: "0.75rem", color: "var(--color-ivory-300)", margin: 0, lineHeight: 1.6 }}>Condé Nast Traveller Gold List · Forbes Five Star · AAA Five Diamond</p>
          </div>
        </div>

        {/* Right: text */}
        <div>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--color-gold-500)", marginBottom: "1.2rem", fontWeight: 500 }}>Who We Are</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3vw,2.6rem)", color: "var(--color-ivory-100)", fontWeight: 400, marginBottom: "2rem", lineHeight: 1.15 }}>
            Half a century of crafting extraordinary moments
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}>
            {paragraphs.map((p, i) => (
              <p key={i} style={{ fontSize: "0.88rem", color: "var(--color-ivory-200)", lineHeight: 1.9, margin: 0, letterSpacing: "0.025em" }}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Values ────────────────────────────────────────────────────────────────────
function Values() {
  const values = [
    { title: "Craft", body: "Every detail — from the thread count of our linens to the provenance of our cheese boards — is deliberate." },
    { title: "Discretion", body: "Your privacy is absolute. Our staff is trained to anticipate, never to intrude." },
    { title: "Sustainability", body: "Since 2012 we operate on 100% renewable energy and source 90% of our kitchen produce locally." },
    { title: "Legacy", body: "We are custodians of a living heritage. Every renovation honours the original vision of Elara Voss." },
  ];
  return (
    <section style={{ background: "var(--color-obsidian-800)", padding: "6rem 2rem", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--color-gold-500)", marginBottom: "0.8rem", fontWeight: 500 }}>Our Philosophy</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3vw,2.6rem)", color: "var(--color-ivory-100)", margin: 0, fontWeight: 400 }}>Four Pillars of LuxuryStay</h2>
        </div>
        <div className="values-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", background: "rgba(255,255,255,0.05)" }}>
          {values.map(({ title, body }) => (
            <div key={title} style={{ background: "var(--color-obsidian-800)", padding: "2.5rem 2rem" }}>
              <div style={{ width: "32px", height: "1px", background: "var(--color-gold-600)", marginBottom: "1.2rem" }} />
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", color: "var(--color-ivory-100)", marginBottom: "0.8rem", fontWeight: 400 }}>{title}</h3>
              <p style={{ fontSize: "0.8rem", color: "var(--color-ivory-300)", lineHeight: 1.8, margin: 0, letterSpacing: "0.025em" }}>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Team ──────────────────────────────────────────────────────────────────────
function Team() {
  const members = [
    { name: "Isabelle Voss", title: "Managing Director", img: "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=600&q=60" },
    { name: "Rafael Monteiro", title: "Executive Chef", img: "https://images.unsplash.com/photo-1622021142947-da7dedc7c39a?w=600&q=60" },
    { name: "Suki Nakamura", title: "Head of Wellness", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=60" },
    { name: "Théo Beauchamp", title: "Chief Concierge", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=60" },
  ];
  return (
    <section id="team" style={{ padding: "6rem 2rem", maxWidth: "1280px", margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
        <p style={{ fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--color-gold-500)", marginBottom: "0.8rem", fontWeight: 500 }}>The Faces Behind the Magic</p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3vw,2.6rem)", color: "var(--color-ivory-100)", margin: 0, fontWeight: 400 }}>Leadership Team</h2>
      </div>
      <div className="team-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.5rem" }}>
        {members.map(({ name, title, img }) => (
          <div key={name} style={{ textAlign: "center" }}>
            <div style={{ position: "relative", overflow: "hidden", aspectRatio: "3/4", marginBottom: "1rem" }}>
              <img src={img} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", filter: "grayscale(30%)" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "40%", background: "linear-gradient(to top, rgba(8,8,8,0.6), transparent)" }} />
            </div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", color: "var(--color-ivory-100)", margin: "0 0 4px", fontWeight: 400 }}>{name}</p>
            <p style={{ fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-gold-500)", margin: 0 }}>{title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Page export ───────────────────────────────────────────────────────────────
export default function About() {
  return (
    <>
      <AboutHero />
      <Story />
      <Values />
      <Team />
    </>
  );
}
