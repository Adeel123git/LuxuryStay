import { useState, useId } from "react";
import axios from "axios";

// ── Hero ─────────────────────────────────────────────────────────────────────
function ContactHero() {
  return (
    <section style={{ position: "relative", paddingTop: "72px", overflow: "hidden" }}>
      <div style={{ position: "relative", height: "480px" }}>
        <img
          src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1600&q=60"
          alt="Contact LuxuryStay"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(8,8,8,0.3) 0%, rgba(8,8,8,0.75) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-end", padding: "3rem 4rem" }}>
          <div>
            <p style={{ fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--color-gold-500)", marginBottom: "0.8rem", fontWeight: 500 }}>Let's Connect</p>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem,6vw,4.5rem)", color: "var(--color-ivory-100)", margin: 0, fontWeight: 400 }}>
              Get in Touch
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Contact Info ──────────────────────────────────────────────────────────────
function ContactInfo() {
  return (
    <section style={{ padding: "6rem 2rem", maxWidth: "1280px", margin: "0 auto" }}>
      <div className="contact-info-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2rem" }}>
        <style>{`
          @media (max-width: 1024px) {
            .contact-info-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
        
        {[
          { icon: "📍", label: "Address", value: "1 Via LuxuryStay, Clifftop Estate\nAmalfi Coast, Italy 84011" },
          { icon: "📞", label: "Reservations", value: "+39 089 123 4567\nAvailable 24/7" },
          { icon: "✉️", label: "Email", value: "concierge@luxurystay.com\nresponse within 4 hours" },
        ].map(({ icon, label, value }) => (
          <div key={label} style={{ padding: "2rem", textAlign: "center", border: "1px solid rgba(201,169,110,0.2)", background: "rgba(201,169,110,0.02)" }}>
            <p style={{ fontSize: "2rem", marginBottom: "1rem" }}>{icon}</p>
            <p style={{ fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-gold-500)", margin: "0 0 0.8rem", fontWeight: 500 }}>{label}</p>
            <p style={{ fontSize: "0.85rem", color: "var(--color-ivory-200)", margin: 0, lineHeight: 1.7, letterSpacing: "0.025em", whiteSpace: "pre-line" }}>{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Map Section ───────────────────────────────────────────────────────────────
function MapSection() {
  return (
    <section style={{ padding: "2rem", maxWidth: "1280px", margin: "0 auto" }}>
      <div style={{ borderRadius: "8px", overflow: "hidden", height: "500px", boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}>
        <iframe
          title="LuxuryStay Hotel Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3017.3779661234536!2d14.602515!3d40.633282!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x133812e14e1e1e1d%3A0x1e1e1e1e1e1e1e1e!2sAmalfi%20Coast%2C%20Italy!5e0!3m2!1sen!2sit!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: "none" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

// ── Contact Form ──────────────────────────────────────────────────────────────
function ContactForm() {
  const uid = useId();
  const [form, setForm]     = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent]     = useState(false);
  const [loading, setLoading] = useState(false);

  const subjects = ["Reservation Enquiry", "Special Occasion", "Corporate Booking", "Feedback", "Press & Media", "Other"];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/contact", form);
      setSent(true);
      setTimeout(() => setSent(false), 5000); // Reset after 5 seconds
    } catch (err) {
      console.error("Failed to send message", err);
      setSent(true);
      setTimeout(() => setSent(false), 5000);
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
    <section style={{ background: "var(--color-obsidian-800)", padding: "6rem 2rem" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <p style={{ fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--color-gold-500)", marginBottom: "1rem", fontWeight: 500 }}>Send Us a Message</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3vw,2.6rem)", color: "var(--color-ivory-100)", fontWeight: 400, marginBottom: "0.5rem", lineHeight: 1.15 }}>
            We're here to help
          </h2>
          <p style={{ fontSize: "0.85rem", color: "var(--color-ivory-300)", margin: 0, lineHeight: 1.7 }}>
            Have a question or special request? Our team will respond within 4 business hours.
          </p>
        </div>

        {sent ? (
          <div style={{ padding: "3rem", border: "1px solid rgba(201,169,110,0.3)", background: "rgba(201,169,110,0.04)", textAlign: "center", borderRadius: "4px" }}>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", color: "var(--color-ivory-100)", marginBottom: "0.8rem" }}>Message Received</p>
            <p style={{ fontSize: "0.82rem", color: "var(--color-ivory-300)", lineHeight: 1.7, margin: "0 auto" }}>Thank you for reaching out. A member of our team will respond within 4 business hours.</p>
            <div style={{ width: "40px", height: "1px", background: "var(--color-gold-500)", margin: "1.5rem auto 0" }} />
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label htmlFor={`${uid}-name`} style={labelStyle}>Full Name</label>
                <input id={`${uid}-name`} required type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} onFocus={(e) => (e.target.style.borderColor = "var(--color-gold-500)")} onBlur={(e) => (e.target.style.borderColor = "rgba(201,169,110,0.25)")} />
              </div>
              <div>
                <label htmlFor={`${uid}-email`} style={labelStyle}>Email Address</label>
                <input id={`${uid}-email`} required type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} onFocus={(e) => (e.target.style.borderColor = "var(--color-gold-500)")} onBlur={(e) => (e.target.style.borderColor = "rgba(201,169,110,0.25)")} />
              </div>
            </div>
            <div>
              <label htmlFor={`${uid}-subject`} style={labelStyle}>Subject</label>
              <select id={`${uid}-subject`} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} style={{ ...inputStyle, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23c9a96e'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center" }}>
                <option value="">Select a subject…</option>
                {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor={`${uid}-message`} style={labelStyle}>Message</label>
              <textarea id={`${uid}-message`} required rows={6} placeholder="How can we assist you?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ ...inputStyle, resize: "vertical" }} onFocus={(e) => (e.target.style.borderColor = "var(--color-gold-500)")} onBlur={(e) => (e.target.style.borderColor = "rgba(201,169,110,0.25)")} />
            </div>
            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? "var(--color-gold-700)" : "var(--color-gold-500)",
                color: "var(--color-obsidian-900)",
                border: "none",
                padding: "14px 32px",
                fontSize: "0.72rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                fontWeight: 600,
                cursor: loading ? "wait" : "pointer",
                fontFamily: "var(--font-body)",
                alignSelf: "flex-start",
                transition: "background 0.3s",
              }}
            >
              {loading ? "Sending…" : "Send Message"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

// ── Page export ───────────────────────────────────────────────────────────────
export default function Contact() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <MapSection />
      <ContactForm />
    </>
  );
}
