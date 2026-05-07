import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function GuestDashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookingsRes, invoicesRes] = await Promise.all([
          axios.get("/bookings/my"),
          axios.get("/billing/my")
        ]);
        setBookings(bookingsRes.data.bookings);
        setInvoices(invoicesRes.data.invoices);
      } catch (err) {
        console.error("Failed to fetch guest data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-20 text-center">Loading your data...</div>;

  return (
    <div className="pt-32 px-10 min-h-screen bg-[#050505] text-[#f5f5f0]">
      <div className="flex justify-between items-end mb-16">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-5xl font-serif">Welcome, {user.name}</h1>
          <p className="text-white/30 mt-2 uppercase tracking-[0.3em] text-[10px]">Hospitality Dashboard • Verified Member</p>
        </motion.div>
        <div className="text-right">
          <div className="text-gold text-[10px] tracking-widest uppercase font-black mb-1">Tier: Diamond Elite</div>
          <div className="text-[9px] text-white/20 uppercase tracking-widest">Points: 24,500</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
        <div className="bg-white/[0.02] p-10 rounded-[3rem] border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-[80px]"></div>
          <h2 className="text-3xl mb-8 font-serif italic text-gold">Current Itinerary</h2>
          <div className="space-y-6">
            {bookings.length > 0 ? bookings.map(booking => (
              <div key={booking._id} className="p-8 bg-white/[0.03] rounded-3xl border border-white/5 hover:border-gold/20 transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="text-xl font-serif">Room {booking.room?.name}</div>
                    <div className="text-[10px] text-white/30 uppercase tracking-[0.2em] mt-1">
                      {new Date(booking.checkIn).toLocaleDateString()} — {new Date(booking.checkOut).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="capitalize px-4 py-1.5 rounded-full bg-gold/10 text-gold text-[9px] font-black tracking-widest uppercase border border-gold/20">
                    {booking.status}
                  </div>
                </div>
                <div className="mt-6 flex gap-4">
                  <Link to={`/rooms/${booking.room?._id}`} className="text-[9px] uppercase font-black tracking-widest text-white/20 hover:text-white transition-all underline underline-offset-4">Room Details</Link>
                </div>
              </div>
            )) : <div className="p-10 text-center text-white/10 italic text-lg font-serif">Your journey awaits. No current bookings.</div>}
          </div>
        </div>

        <div className="bg-white/[0.02] p-10 rounded-[3rem] border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[80px]"></div>
          <h2 className="text-3xl mb-8 font-serif italic text-gold">Billing & Assets</h2>
          <div className="space-y-6">
            {invoices.length > 0 ? invoices.map(invoice => (
              <Link to={`/billing/${invoice._id}`} key={invoice._id} className="p-8 bg-white/[0.03] hover:bg-white/[0.06] rounded-3xl border border-white/5 hover:border-gold/20 transition-all block group">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-xl font-serif flex items-center gap-3">
                      {invoice.invoiceNumber}
                      <span className="text-[8px] text-gold uppercase tracking-[0.3em] bg-gold/5 px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all font-black">View Audit</span>
                    </div>
                    <div className="text-lg text-white/60 mt-2 font-serif">${invoice.amount.toLocaleString()}</div>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                    invoice.status === 'paid' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                  }`}>
                    {invoice.status}
                  </div>
                </div>
              </Link>
            )) : <div className="p-10 text-center text-white/10 italic text-lg font-serif">Status: Clear. No pending invoices.</div>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
        <div className="bg-white/[0.02] p-10 rounded-[3rem] border border-white/5">
          <h2 className="text-3xl mb-8 font-serif italic text-gold">Hospitality Review</h2>
          <form onSubmit={async (e) => {
            e.preventDefault();
            const rating = e.target.rating.value;
            const comment = e.target.comment.value;
            try {
              await axios.post("/feedback", { rating, comment });
              alert("Your experience has been logged. Thank you.");
              e.target.reset();
            } catch (err) {
              alert("Transmission failed. Please try again.");
            }
          }}>
            <div className="mb-6 flex items-center gap-6">
              <label className="text-[9px] uppercase tracking-widest text-white/30 font-black">Rating Scale (1-5)</label>
              <input type="number" name="rating" min="1" max="5" defaultValue="5" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 w-20 text-white focus:border-gold/40 outline-none transition-all" />
            </div>
            <div className="mb-8">
              <label className="text-[9px] uppercase tracking-widest text-white/30 font-black block mb-4">Personal Narrative</label>
              <textarea name="comment" required className="bg-white/5 border border-white/10 rounded-2xl px-6 py-5 w-full h-32 text-white focus:border-gold/40 outline-none transition-all resize-none" placeholder="How was your stay at LuxuryStay?"></textarea>
            </div>
            <button type="submit" className="px-12 py-5 bg-gold text-obsidian font-black uppercase text-[10px] tracking-[0.4em] rounded-2xl hover:bg-gold-400 transition-all shadow-[0_10px_30px_rgba(201,169,110,0.2)]">
              Post Review
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-white/[0.02] p-10 rounded-[3rem] border border-white/5">
            <h2 className="text-3xl mb-8 font-serif italic text-gold">Service Concierge</h2>
            <div className="grid grid-cols-2 gap-4">
              <ServiceBtn label="In-Room Dining" icon="🍽️" />
              <ServiceBtn label="Elite Valet" icon="🚗" />
              <ServiceBtn label="Sartorial Laundry" icon="🧺" />
              <ServiceBtn label="Wellness Spa" icon="🧖‍♀️" />
            </div>
          </div>
          
          <div className="bg-white/[0.02] p-10 rounded-[3rem] border border-gold/10">
            <h3 className="text-xl font-serif mb-6 text-gold italic">Immediate Assistance</h3>
            <form onSubmit={async (e) => {
              e.preventDefault();
              const category = e.target.category.value;
              const description = e.target.description.value;
              try {
                await axios.post("/maintenance", { 
                  category, 
                  issueDescription: description,
                  room: bookings[0]?.room?._id 
                });
                alert("Concierge system notified. Staff dispatched.");
                e.target.reset();
              } catch (err) {
                alert("Dispatch failed. Please call the front desk.");
              }
            }}>
              <select name="category" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white mb-4 outline-none focus:border-gold/40 transition-all">
                <option value="plumbing" className="bg-obsidian-900">Hydraulic Issue (Plumbing)</option>
                <option value="electrical" className="bg-obsidian-900">Atmospheric Control (AC/Lights)</option>
                <option value="furniture" className="bg-obsidian-900">Furnishing Integrity</option>
                <option value="appliance" className="bg-obsidian-900">Electronic Systems</option>
              </select>
              <textarea 
                name="description" 
                required 
                placeholder="Log your request details..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white h-24 mb-6 outline-none focus:border-gold/40 transition-all resize-none"
              />
              <button type="submit" className="w-full py-4 bg-white text-obsidian font-black uppercase text-[9px] tracking-[0.5em] rounded-xl hover:bg-gold transition-all">
                Dispatch Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceBtn({ label, icon }) {
  return (
    <button className="flex items-center gap-3 px-6 py-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-all">
      <span className="text-xl">{icon}</span>
      <span className="text-sm font-light tracking-wide">{label}</span>
    </button>
  );
}
