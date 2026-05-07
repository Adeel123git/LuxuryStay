import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

export default function BillingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [billing, setBilling] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBilling = async () => {
      try {
        const res = await axios.get(`/billing/${id}`);
        setBilling(res.data.billing);
      } catch (err) {
        console.error("Failed to fetch billing", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBilling();
  }, [id]);

  if (loading) return <div className="p-20 text-center text-ivory-300">Generating Invoice...</div>;
  if (!billing) return <div className="p-20 text-center text-red-400">Invoice not found.</div>;

  const booking = billing.booking || {};
  const subtotal = booking.subtotal || (billing.amount / 1.12);
  const tax = booking.tax || (billing.amount - subtotal);

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-[var(--color-obsidian-900)] flex justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl w-full bg-[#111] border border-white/5 p-12 rounded-3xl shadow-2xl relative overflow-hidden"
      >
        {/* Decorative Gold Bar */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />

        <div className="flex justify-between items-start mb-16">
          <div>
            <h1 className="text-4xl font-serif text-ivory-100 mb-2 italic">LuxuryStay</h1>
            <p className="text-gold text-xs tracking-[0.3em] uppercase">Luxury Hotel & Spa</p>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-serif text-ivory-100 mb-1">Invoice</h2>
            <p className="text-ivory-300/60 text-sm">{billing.invoiceNumber}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-xs tracking-widest uppercase text-ivory-300/40 mb-4 font-medium">Billed To</h3>
            <p className="text-ivory-100 font-medium text-lg">{billing.user?.name}</p>
            <p className="text-ivory-300/60 text-sm">{billing.user?.email}</p>
          </div>
          <div className="text-right">
            <h3 className="text-xs tracking-widest uppercase text-ivory-300/40 mb-4 font-medium">Payment Info</h3>
            <p className="text-ivory-100 text-sm">Method: <span className="capitalize">{billing.paymentMethod}</span></p>
            <p className="text-ivory-100 text-sm">Date: {new Date(billing.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        {/* Breakdown Table */}
        <div className="mb-12">
          <div className="flex justify-between py-4 border-b border-white/5 text-ivory-100/60 text-xs uppercase tracking-widest">
            <span>Description</span>
            <span>Amount</span>
          </div>
          <div className="py-6 flex justify-between items-center border-b border-white/5">
            <div>
              <p className="text-ivory-100 font-medium">Room Accommodation</p>
              <p className="text-ivory-300/40 text-xs">Standard Rate Plan</p>
            </div>
            <span className="text-ivory-100 font-serif text-lg">${Math.round(subtotal).toLocaleString()}</span>
          </div>
        </div>

        {/* Totals Section */}
        <div className="flex justify-end mb-16">
          <div className="w-full max-w-[240px] space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-ivory-300/60 font-light">Subtotal</span>
              <span className="text-ivory-100">${Math.round(subtotal).toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-ivory-300/60 font-light">Tax (12%)</span>
              <span className="text-ivory-100">${Math.round(tax).toLocaleString()}</span>
            </div>
            <div className="flex justify-between pt-4 border-t border-gold/20 text-xl">
              <span className="text-gold font-serif">Total Amount</span>
              <span className="text- gold font-serif text-2xl">${billing.amount.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={() => window.print()}
            className="flex-1 px-8 py-4 bg-white/5 hover:bg-white/10 text-ivory-100 border border-white/10 rounded-xl transition-all font-medium text-sm tracking-widest uppercase"
          >
            Download PDF
          </button>
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex-1 px-8 py-4 bg-gold text-obsidian rounded-xl transition-all font-bold text-sm tracking-widest uppercase hover:bg-gold-400"
          >
            Back to Dashboard
          </button>
        </div>

        <p className="mt-12 text-center text-[10px] text-ivory-300/30 uppercase tracking-[0.4em]">
          Thank you for choosing LuxuryStay HMS — Excellence in Hospitality
        </p>
      </motion.div>
    </div>
  );
}
