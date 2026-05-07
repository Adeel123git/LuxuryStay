import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("inventory");
  const [loading, setLoading] = useState(false);
  
  // Data States
  const [stats, setStats] = useState({ totalRevenue: 0, occupancyRate: 0, confirmedBookings: 0, totalRooms: 0 });
  const [rooms, setRooms] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [maintenance, setMaintenance] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [messages, setMessages] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  
  // Modal States
  const [showModal, setShowModal] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  
  const [formData, setFormData] = useState({
    name: "", category: "Deluxe", price: 350, size: 45, guests: 2, 
    view: "Cityscape Skyline", shortDescription: "", description: "",
    amenities: "Spa access, Private bar, Smart climate", images: "", status: "Available" 
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [analyticsRes, roomsRes, tasksRes, maintRes, bookingsRes, feedRes, invRes, msgRes] = await Promise.all([
        axios.get("/reports/analytics"),
        axios.get("/rooms"),
        axios.get("/housekeeping"),
        axios.get("/maintenance"),
        axios.get("/bookings/all"),
        axios.get("/feedback"),
        axios.get("/billing/all"),
        axios.get("/contact")
      ]);
      if (analyticsRes.data.success) {
        setAnalytics(analyticsRes.data.data);
        // Map analytics to old stats for compatibility if needed
        setStats({
          totalRevenue: analyticsRes.data.data.totalRevenue,
          occupancyRate: analyticsRes.data.data.occupancy.rate,
          confirmedBookings: analyticsRes.data.data.bookingStats.find(s => s._id === 'confirmed')?.count || 0,
          totalRooms: analyticsRes.data.data.occupancy.total
        });
      }
      if (roomsRes.data.success) setRooms(roomsRes.data.rooms);
      if (tasksRes.data.success) setTasks(tasksRes.data.tasks);
      if (maintRes.data.success) setMaintenance(maintRes.data.requests);
      if (bookingsRes?.data?.success) setBookings(bookingsRes.data.bookings || []);
      if (feedRes?.data?.success) setFeedbacks(feedRes.data.feedbacks || feedRes.data.data || []);
      if (invRes?.data?.success) setInvoices(invRes.data.invoices || []);
      if (msgRes?.data?.success) setMessages(msgRes.data.messages || msgRes.data.data || []);
    } catch (err) {
      console.error("Master Sync Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Room Management Logic
  const openModal = (room = null) => {
    if (room) {
      setEditingRoom(room);
      setFormData({
        name: room.name, category: room.category, price: room.price,
        size: room.size || 45, guests: room.guests || 2, view: room.view || "Cityscape Skyline",
        shortDescription: room.shortDescription || "", description: room.description || "",
        amenities: room.amenities?.join(", ") || "", images: room.images?.join(", ") || "",
        status: room.status
      });
    } else {
      setEditingRoom(null);
      setFormData({ 
        name: "", category: "Deluxe", price: 350, size: 45, guests: 2, 
        view: "Cityscape Skyline", shortDescription: "", description: "",
        amenities: "Spa access, Private bar, Smart climate", images: "", status: "Available" 
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const imageAssets = {
        Studio: ["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200", "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200"],
        Deluxe: ["https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200", "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200"],
        Suite: ["https://images.unsplash.com/photo-1578683010236-d716f9759678?w=1200", "https://images.unsplash.com/photo-1590490359683-658d3d23f972?w=1200"],
        Villa: ["https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200", "https://images.unsplash.com/photo-1512918766674-ed62b996386e?w=1200"],
        Penthouse: ["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200", "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200"]
      };

      const imageArray = formData.images 
        ? formData.images.split(",").map(img => img.trim()).filter(img => img !== "")
        : imageAssets[formData.category];

      const payload = {
        ...formData,
        amenities: formData.amenities.split(",").map(a => a.trim()),
        images: imageArray,
        price: Number(formData.price),
        size: Number(formData.size),
        guests: Number(formData.guests),
      };

      if (editingRoom) {
        await axios.put(`/rooms/${editingRoom._id}`, payload);
      } else {
        await axios.post("/rooms", payload);
      }
      setShowModal(false);
      fetchData();
      alert("Synchronization Successful.");
    } catch (err) {
      alert("Sync Failure: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteItem = async (type, id) => {
    if (!window.confirm(`Are you absolutely sure you want to PERMANENTLY DELETE this ${type}? This action will remove it from the database.`)) return;
    try {
      let endpoint = '';
      if (type === 'room') endpoint = `/rooms/${id}`;
      else if (type === 'booking') endpoint = `/bookings/${id}`;
      else if (type === 'billing') endpoint = `/billing/${id}`;
      else if (type === 'housekeeping') endpoint = `/housekeeping/${id}`;
      else if (type === 'maintenance') endpoint = `/maintenance/${id}`;
      else if (type === 'feedback') endpoint = `/feedback/${id}`;
      else if (type === 'message') endpoint = `/contact/${id}`;
      
      await axios.delete(endpoint);
      fetchData();
    } catch (err) {
      alert("Delete failed: " + (err.response?.data?.message || err.message));
    }
  };

  const handleUpdateStatus = async (type, id, status) => {
    try {
      if (type === 'housekeeping') {
        await axios.patch(`/housekeeping/${id}`, { status });
      } else if (type === 'maintenance') {
        await axios.patch(`/maintenance/${id}`, { status });
      } else if (type === 'room') {
        await axios.put(`/rooms/${id}`, { status });
      }
      fetchData();
    } catch (err) {
      alert("Status update failed");
    }
  };

  const handleUpdateBooking = async (id, status) => {
    try {
      if (status === 'cancelled') {
        await axios.patch(`/bookings/${id}/cancel`);
      } else {
        await axios.patch(`/bookings/${id}/status`, { status });
      }
      fetchData();
    } catch (err) {
      alert("Booking update failed: " + (err.response?.data?.message || err.message));
    }
  };

  const handleGenerateInvoice = async (bookingId) => {
    try {
      setLoading(true);
      const res = await axios.post(`/billing/generate/${bookingId}`);
      if (res.data.success) {
        alert("Invoice Generated Successfully");
        fetchData();
        setActiveTab("billing");
      }
    } catch (err) {
      alert("Invoice Generation Failed: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateInvoice = async (id, status) => {
    try {
      await axios.patch(`/billing/${id}/status`, { status });
      fetchData();
    } catch (err) {
      alert("Invoice update failed");
    }
  };

  const handleUpdateMessage = async (id) => {
    try {
      await axios.patch(`/contact/${id}/read`);
      fetchData();
    } catch (err) {
      alert("Message update failed");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#050505] text-[#f5f5f0]">
      {/* Sidebar Navigation */}
      <div className="w-80 h-screen fixed left-0 top-0 bg-black/40 backdrop-blur-3xl border-r border-white/5 p-10 flex flex-col pt-32">
        <div className="mb-12">
          <div className="text-gold text-[10px] tracking-[0.5em] uppercase font-black mb-2">LuxuryStay</div>
          <h2 className="text-3xl font-serif">Master Console</h2>
        </div>
        
        <nav className="flex flex-col gap-4">
          <SidebarLink icon="📊" title="Executive Overview" active={activeTab === "overview"} onClick={() => setActiveTab("overview")} />
          <SidebarLink icon="🔑" title="Inventory Core" active={activeTab === "inventory"} onClick={() => setActiveTab("inventory")} />
          <SidebarLink icon="📅" title="Reservation Logs" active={activeTab === "bookings"} onClick={() => setActiveTab("bookings")} />
          <SidebarLink icon="🧹" title="Housekeeping Ops" active={activeTab === "housekeeping"} onClick={() => setActiveTab("housekeeping")} />
          <SidebarLink icon="🔧" title="Maintenance Hub" active={activeTab === "maintenance"} onClick={() => setActiveTab("maintenance")} />
          <SidebarLink icon="💬" title="Guest Feedbacks" active={activeTab === "feedbacks"} onClick={() => setActiveTab("feedbacks")} />
          <SidebarLink icon="💳" title="Financial Center" active={activeTab === "billing"} onClick={() => setActiveTab("billing")} />
          <SidebarLink icon="✉️" title="Guest Inbox" active={activeTab === "messages"} onClick={() => setActiveTab("messages")} />
        </nav>
        
        <div className="mt-auto pt-10 border-t border-white/5 text-[9px] text-white/20 uppercase tracking-[0.3em]">
          Administrator Authenticated<br/>Node: {user?.id}
        </div>
      </div>

      {/* Main Experience Area */}
      <div className="ml-80 flex-1 p-10 pt-32">
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
            
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <>
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <h1 className="text-5xl font-serif">Executive Intelligence</h1>
                    <p className="text-white/40 mt-2 uppercase tracking-[0.3em] text-[10px]">Strategic Operations & Pulse</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-serif text-gold">${analytics?.totalRevenue?.toLocaleString()}</div>
                    <div className="text-[9px] uppercase tracking-widest text-white/30">Total Gross Revenue</div>
                  </div>
                </div>

                {/* Analytics Snapshot */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                  {/* Revenue Trend Visual */}
                  <div className="lg:col-span-2 bg-white/[0.03] border border-white/5 p-10 rounded-[3rem] relative overflow-hidden h-80">
                    <h3 className="text-[10px] uppercase tracking-widest text-white/40 mb-10">Revenue Momentum (Weekly)</h3>
                    <div className="flex items-end justify-between h-40 gap-4 mt-8">
                      {analytics?.revenueTrends?.map((d, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                          <div className="text-[9px] text-white/0 group-hover:text-gold transition-all duration-500 font-bold">${d.dailyTotal}</div>
                          <motion.div 
                            initial={{ height: 0 }}
                            animate={{ height: `${(d.dailyTotal / (Math.max(...analytics.revenueTrends.map(x => x.dailyTotal)) || 1)) * 100}%` }}
                            transition={{ duration: 1, ease: "circOut" }}
                            className="w-full bg-gold/20 group-hover:bg-gold/50 rounded-t-xl transition-all border-t border-gold/30 shadow-[0_0_20px_rgba(201,169,110,0.1)]"
                          />
                          <div className="text-[8px] text-white/20 uppercase tracking-tighter whitespace-nowrap">{d._id.split('-').slice(1).join('/')}</div>
                        </div>
                      ))}
                      {!analytics?.revenueTrends?.length && <div className="absolute inset-0 flex items-center justify-center text-white/10 italic font-serif">Awaiting statistical synchronization...</div>}
                    </div>
                  </div>

                  {/* Occupancy Pulse Circle */}
                  <div className="bg-white/[0.03] border border-white/5 p-10 rounded-[3rem] flex flex-col items-center justify-center text-center">
                    <h3 className="text-[10px] uppercase tracking-widest text-white/40 mb-8 w-full text-left">Occupancy Pulse</h3>
                    <div className="relative w-44 h-44 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90">
                        <circle cx="88" cy="88" r="75" fill="transparent" stroke="currentColor" strokeWidth="10" className="text-white/5" />
                        <motion.circle 
                          cx="88" cy="88" r="75" fill="transparent" stroke="currentColor" strokeWidth="10" 
                          strokeDasharray="471"
                          initial={{ strokeDashoffset: 471 }}
                          animate={{ strokeDashoffset: 471 - (471 * (analytics?.occupancy?.rate || 0)) / 100 }}
                          transition={{ duration: 1.5, ease: "circOut" }}
                          strokeLinecap="round"
                          className="text-gold" 
                        />
                      </svg>
                      <div className="absolute flex flex-col">
                        <span className="text-5xl font-serif text-white">{analytics?.occupancy?.rate}%</span>
                        <span className="text-[9px] uppercase tracking-widest text-white/30">Occupied</span>
                      </div>
                    </div>
                    <div className="mt-8 text-[9px] text-gold/60 uppercase tracking-[0.2em] font-black">
                      {analytics?.occupancy?.occupied} / {analytics?.occupancy?.total} Units Securely Active
                    </div>
                  </div>
                </div>

                {/* Intelligence Insights */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                  <div className="bg-white/[0.02] p-8 rounded-[2.5rem] border border-white/5 group hover:border-gold/20 transition-all">
                    <div className="text-white/30 text-[9px] uppercase tracking-widest mb-4">Leading Tier</div>
                    <div className="text-2xl font-serif text-gold group-hover:scale-105 transition-transform">{analytics?.popularCategories[0]?._id || "Calculating..."}</div>
                    <div className="text-[9px] text-white/20 mt-2">Maximum Revenue Yield</div>
                  </div>
                  <div className="bg-white/[0.02] p-8 rounded-[2.5rem] border border-white/5 group hover:border-emerald-500/20 transition-all">
                    <div className="text-white/30 text-[9px] uppercase tracking-widest mb-4">Operations Velocity</div>
                    <div className="text-2xl font-serif text-white">{messages.filter(m => m.read).length} / {messages.length}</div>
                    <div className="text-[9px] text-white/20 mt-2">Inquiries Resolved Today</div>
                  </div>
                  <div className="bg-white/[0.02] p-8 rounded-[2.5rem] border border-white/5 text-center">
                    <div className="text-[9px] uppercase tracking-widest text-white/30 mb-2">Audit Status</div>
                    <div className="text-xs font-black text-emerald-500 tracking-[0.3em]">ALL SYSTEMS GO</div>
                  </div>
                  <div className="bg-gold/10 p-8 rounded-[2.5rem] border border-gold/20 flex flex-col justify-center">
                    <div className="text-gold text-[9px] uppercase font-black tracking-widest mb-3">Strategic Insight</div>
                    <div className="text-xs font-serif italic text-white/80 leading-relaxed uppercase tracking-tighter">
                      {analytics?.occupancy?.rate > 80 ? "Critical mass reached. Inventory scarcity detected for next 48 hours." : "Stable operation. Inventory maintenance is within optimal parameters."}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Inventory Tab */}
            {activeTab === "inventory" && (
              <>
                <div className="flex justify-between items-end mb-12">
                  <h1 className="text-5xl font-serif">Asset Portfolio</h1>
                  <button onClick={() => openModal()} className="px-10 py-5 bg-gold text-obsidian rounded-2xl font-black text-xs tracking-widest uppercase hover:bg-gold-400 transition-all">+ REGISTER UNIT</button>
                </div>
                <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] overflow-hidden backdrop-blur-3xl">
                  <table className="w-full text-left">
                    <thead className="bg-white/5 text-[9px] tracking-[0.3em] uppercase text-gold/30">
                      <tr><th className="px-10 py-6">Unit Identity</th><th className="px-10 py-6">Category</th><th className="px-10 py-6">Rate</th><th className="px-10 py-6">Status</th><th className="px-10 py-6 text-right">Actions</th></tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {rooms.map(room => (
                        <tr key={room._id} className="hover:bg-white/[0.01]">
                          <td className="px-10 py-6"><div className="font-serif text-lg">{room.name}</div><div className="text-[10px] text-white/20">{room.view}</div></td>
                          <td className="px-10 py-6 text-xs text-white/50">{room.category}</td>
                          <td className="px-10 py-6 text-gold">${room.price}</td>
                          <td className="px-10 py-6">
                            <select 
                              value={room.status} 
                              onChange={(e) => handleUpdateStatus('room', room._id, e.target.value)}
                              className={`bg-transparent border-none outline-none text-[10px] font-black tracking-widest uppercase cursor-pointer ${room.status === 'Available' ? 'text-emerald-500' : 'text-orange-500'}`}
                            >
                              <option value="Available" className="bg-obsidian-800 text-emerald-500">Available</option>
                              <option value="Occupied" className="bg-obsidian-800 text-orange-500">Occupied</option>
                              <option value="Maintenance" className="bg-obsidian-800 text-red-500">Maintenance</option>
                              <option value="Cleaning" className="bg-obsidian-800 text-blue-500">Cleaning</option>
                            </select>
                          </td>
                          <td className="px-10 py-6 text-right flex justify-end gap-5">
                            <button onClick={() => openModal(room)} className="text-white/20 hover:text-gold text-[10px] font-bold uppercase tracking-widest bg-white/5 px-3 py-1 rounded-lg transition-all">Edit</button>
                            <button onClick={() => handleDeleteItem('room', room._id)} className="text-red-900/40 hover:text-red-500 text-[10px] font-bold uppercase tracking-widest bg-red-900/5 px-3 py-1 rounded-lg transition-all">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* Housekeeping Tab */}
            {activeTab === "housekeeping" && (
              <>
                <h1 className="text-5xl font-serif mb-12">Logistics: Housekeeping</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {tasks.map(task => (
                    <div key={task._id} className="bg-white/[0.03] p-8 rounded-[2rem] border border-white/5 border-l-4 border-l-gold">
                      <div className="flex justify-between mb-4">
                        <span className="text-xl font-serif">Room {task.room?.name}</span>
                        <span className="px-3 py-1 bg-white/5 rounded-full text-[9px] uppercase tracking-widest text-gold">{task.priority}</span>
                      </div>
                      <p className="text-sm text-white/40 mb-6">{task.taskType} • Status: <span className="text-white/80">{task.status}</span></p>
                      <div className="flex gap-4">
                        <button onClick={() => handleUpdateStatus('housekeeping', task._id, 'in_progress')} className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] uppercase font-bold tracking-widest transition-all">Mark In Progress</button>
                        <button onClick={() => handleUpdateStatus('housekeeping', task._id, 'completed')} className="flex-1 py-3 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 rounded-xl text-[10px] uppercase font-bold tracking-widest transition-all">Mark Cleaned</button>
                      </div>
                      <button onClick={() => handleDeleteItem('housekeeping', task._id)} className="w-full mt-4 py-2 text-red-500/30 hover:text-red-500 text-[9px] uppercase tracking-widest font-black transition-all">Delete Task</button>
                    </div>
                  ))}
                  {tasks.length === 0 && <div className="col-span-full p-20 text-center text-white/5 italic text-3xl font-serif">No active tasks assigned.</div>}
                </div>
              </>
            )}

            {/* Maintenance Tab */}
            {activeTab === "maintenance" && (
              <>
                <h1 className="text-5xl font-serif mb-12">Infrastructure Maintenance</h1>
                <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-white/5 text-[9px] tracking-[0.3em] uppercase text-white/30">
                      <tr><th className="px-10 py-6">Affected Area</th><th className="px-10 py-6">Issue Category</th><th className="px-10 py-6">Status</th><th className="px-10 py-6 text-right">Action</th></tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {maintenance.map(m => (
                        <tr key={m._id}>
                          <td className="px-10 py-6"><div className="font-serif">Room {m.room?.name}</div></td>
                          <td className="px-10 py-6 text-xs text-white/50">{m.category}</td>
                          <td className="px-10 py-6"><span className={`text-[10px] font-black tracking-widest uppercase ${m.status === 'open' ? 'text-red-400' : 'text-emerald-400'}`}>{m.status}</span></td>
                          <td className="px-10 py-6 text-right flex justify-end gap-3">
                            <button onClick={() => handleUpdateStatus('maintenance', m._id, 'resolved')} className="text-gold/60 hover:text-gold text-[10px] font-black uppercase tracking-widest transition-all">Resolve</button>
                            <button onClick={() => handleDeleteItem('maintenance', m._id)} className="text-red-500/30 hover:text-red-500 text-[10px] font-black uppercase tracking-widest transition-all">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* Bookings Tab */}
            {activeTab === "bookings" && (
              <>
                <h1 className="text-5xl font-serif mb-12">Reservation Logs</h1>
                <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-white/5 text-[9px] tracking-[0.3em] uppercase text-white/30">
                      <tr>
                        <th className="px-10 py-6">Guest Info</th>
                        <th className="px-10 py-6">Room & Dates</th>
                        <th className="px-10 py-6">Status</th>
                        <th className="px-10 py-6 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {bookings.map(b => (
                        <tr key={b._id} className="hover:bg-white/[0.01]">
                          <td className="px-10 py-6">
                            <div className="font-serif">{b.user?.name || "Unknown"}</div>
                            <div className="text-[10px] text-white/40">{b.user?.email || "No Email"}</div>
                          </td>
                          <td className="px-10 py-6">
                            <div className="text-sm">{b.room?.name || "N/A"}</div>
                            <div className="text-[10px] text-white/50">{new Date(b.checkIn).toLocaleDateString()} - {new Date(b.checkOut).toLocaleDateString()}</div>
                          </td>
                          <td className="px-10 py-6">
                            <span className={`px-3 py-1 rounded-full text-[9px] uppercase tracking-widest font-bold ${b.status === 'pending' ? 'bg-gold/20 text-gold' : b.status === 'confirmed' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>{b.status}</span>
                          </td>
                          <td className="px-10 py-6 flex justify-end gap-3 text-right items-center">
                            {b.status === 'pending' && <button onClick={() => handleUpdateBooking(b._id, 'confirmed')} className="text-emerald-400 hover:text-emerald-300 text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-lg">Approve</button>}
                            {b.status === 'confirmed' && <button onClick={() => handleGenerateInvoice(b._id)} className="text-gold hover:text-gold-300 text-[10px] font-black uppercase tracking-widest bg-gold/10 px-3 py-1 rounded-lg">Generate Invoice</button>}
                            {b.status !== 'cancelled' && <button onClick={() => handleUpdateBooking(b._id, 'cancelled')} className="text-red-400 hover:text-red-300 text-[10px] font-black uppercase tracking-widest bg-red-500/10 px-3 py-1 rounded-lg">Cancel</button>}
                            <button onClick={() => handleDeleteItem('booking', b._id)} className="text-white/20 hover:text-red-500 text-[10px] font-black uppercase tracking-widest px-2 transition-all">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* Feedbacks Tab */}
            {activeTab === "feedbacks" && (
              <>
                <h1 className="text-5xl font-serif mb-12">Guest Experience Feedback</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {feedbacks.map(f => (
                    <div key={f._id} className="bg-white/[0.03] p-8 rounded-[2rem] border border-white/5">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xl font-serif">{f.user? f.user.name || f.name : "Guest"}</span>
                        <div className="flex items-center gap-4">
                          <span className="text-gold text-lg">{"★".repeat(f.rating).padEnd(5, '☆')}</span>
                          <button onClick={() => handleDeleteItem('feedback', f._id)} className="text-red-500/20 hover:text-red-500 text-xs">✕</button>
                        </div>
                      </div>
                      <p className="text-sm text-white/60 mb-2 italic">"{f.comment}"</p>
                      <div className="text-[9px] text-white/30 mt-4 uppercase tracking-widest">{new Date(f.createdAt).toLocaleDateString()}</div>
                    </div>
                  ))}
                  {feedbacks.length === 0 && <div className="col-span-full p-20 text-center text-white/5 italic text-3xl font-serif">No feedbacks received yet.</div>}
                </div>
              </>
            )}

            {/* Financials Tab */}
            {activeTab === "billing" && (
              <>
                <h1 className="text-5xl font-serif mb-12">Financial Oversight</h1>
                <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-white/5 text-[9px] tracking-[0.3em] uppercase text-white/30">
                      <tr>
                        <th className="px-10 py-6">Invoice #</th>
                        <th className="px-10 py-6">Guest / Method</th>
                        <th className="px-10 py-6">Amount</th>
                        <th className="px-10 py-6">Status</th>
                        <th className="px-10 py-6 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {invoices.map(inv => (
                        <tr key={inv._id} className="hover:bg-white/[0.01]">
                          <td className="px-10 py-6 font-serif">{inv.invoiceNumber}</td>
                          <td className="px-10 py-6 text-sm text-white/50">{inv.user?.name || "Unknown"} <br/><span className="text-[9px] uppercase">{inv.paymentMethod}</span></td>
                          <td className="px-10 py-6 text-gold">${inv.amount?.toLocaleString()}</td>
                          <td className="px-10 py-6"><span className={`px-3 py-1 rounded-full text-[9px] uppercase font-bold ${inv.status === 'paid' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>{inv.status}</span></td>
                          <td className="px-10 py-6 text-right flex justify-end gap-3 text-right items-center">
                            <Link to={`/billing/${inv._id}`} className="text-white/40 hover:text-white text-[10px] uppercase font-black tracking-widest bg-white/5 px-3 py-1 rounded-lg">Details</Link>
                            {inv.status !== 'paid' && <button onClick={() => handleUpdateInvoice(inv._id, 'paid')} className="text-emerald-400 hover:text-emerald-300 text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-lg">Mark Paid</button>}
                            <button onClick={() => handleDeleteItem('billing', inv._id)} className="text-red-500/30 hover:text-red-500 text-[10px] font-black uppercase tracking-widest px-2 transition-all">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {invoices.length === 0 && <div className="p-20 text-center text-white/5 italic text-3xl font-serif">No transactions yet.</div>}
                </div>
              </>
            )}

            {/* Messages Tab */}
            {activeTab === "messages" && (
              <>
                <div className="flex justify-between items-end mb-12">
                  <h1 className="text-5xl font-serif">Guest Inbox</h1>
                  <button onClick={async () => {
                    if (window.confirm("Archive all read messages?")) {
                      // Implementation for bulk resolve could be added here
                      alert("Feature currently limited to individual resolution.");
                    }
                  }} className="text-[10px] text-white/20 hover:text-gold uppercase tracking-widest font-black transition-all">Archiving Options</button>
                </div>
                <div className="grid grid-cols-1 gap-6">
                  {messages.map(msg => (
                    <div key={msg._id} className={`bg-white/[0.03] p-8 rounded-[2rem] border border-white/5 ${!msg.isRead ? 'border-l-4 border-l-gold' : ''}`}>
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <div className="text-xl font-serif">{msg.name}</div>
                          <div className="text-xs text-white/40">{msg.email}</div>
                        </div>
                        <div className="text-[10px] text-gold uppercase tracking-widest px-3 py-1 rounded-full bg-gold/10">{msg.subject}</div>
                      </div>
                      <p className="text-sm text-white/80 mb-6">{msg.message}</p>
                      <div className="flex justify-between items-center">
                        <div className="text-[9px] text-white/30 uppercase tracking-widest">{new Date(msg.createdAt).toLocaleDateString()}</div>
                        <div className="flex gap-4 items-center">
                          {!msg.isRead && (
                            <button onClick={() => handleUpdateMessage(msg._id)} className="text-emerald-400 hover:text-emerald-300 text-[10px] font-black uppercase tracking-widest">Mark Resolved</button>
                          )}
                          {msg.isRead && <span className="text-[10px] text-white/20 uppercase tracking-widest font-black">Resolved</span>}
                          <button onClick={() => handleDeleteItem('message', msg._id)} className="text-red-500/20 hover:text-red-500 text-[10px] font-black uppercase tracking-widest">Delete</button>
                        </div>
                      </div>
                    </div>
                  ))}
                  {messages.length === 0 && <div className="col-span-full p-20 text-center text-white/5 italic text-3xl font-serif">Inbox is completely clean.</div>}
                </div>
              </>
            )}

          </motion.div>
        </AnimatePresence>
      </div>

      {/* Asset Modal (Register/Edit) */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-obsidian-800 w-full max-w-4xl p-16 rounded-[4rem] border border-gold/20 shadow-2xl overflow-y-auto max-h-[80vh]">
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-4xl font-serif text-gold italic">{editingRoom ? "Configure Asset" : "Initialize Asset"}</h2>
                <button onClick={() => setShowModal(false)} className="text-white/20 hover:text-white text-3xl">✕</button>
              </div>
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-10">
                <div className="col-span-2"><ItemLabel label="Commercial Name" /><input required className="p-input" value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} /></div>
                <div><ItemLabel label="Category" /><select className="p-input" value={formData.category} onChange={e=>setFormData({...formData, category: e.target.value})}>{["Studio", "Deluxe", "Suite", "Villa", "Penthouse"].map(c=><option key={c} value={c}>{c}</option>)}</select></div>
                <div><ItemLabel label="Rate ($)" /><input type="number" className="p-input" value={formData.price} onChange={e=>setFormData({...formData, price: e.target.value})} /></div>
                <button type="submit" className="col-span-2 py-6 bg-gold text-obsidian rounded-2xl font-black uppercase tracking-[0.5em] mt-10">{editingRoom ? "UPDATE PARAMETERS" : "INITIALIZE UNIT"}</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .p-input { @apply w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-gold/30 outline-none; }
      `}</style>
    </div>
  );
};

function SidebarLink({ icon, title, active, onClick }) {
  return (
    <button onClick={onClick} className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all ${active ? 'bg-gold text-obsidian font-black shadow-[0_10px_30px_rgba(201,169,110,0.2)]' : 'text-white/40 hover:text-white hover:bg-white/5'}`}>
      <span className="text-xl">{icon}</span>
      <span className="text-[10px] uppercase tracking-[0.2em]">{title}</span>
    </button>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white/[0.02] p-10 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
      <div className="absolute -right-5 -top-5 text-[8rem] opacity-[0.02] group-hover:opacity-[0.05] transition-all rotate-12">{icon}</div>
      <div className="relative z-10">
        <div className={`text-2xl ${color} mb-6`}>{icon}</div>
        <div className="text-white/30 text-[9px] tracking-[0.3em] uppercase mb-1">{title}</div>
        <div className="text-4xl font-serif">{value}</div>
      </div>
    </div>
  );
}

function ItemLabel({ label }) {
  return <label className="text-[9px] uppercase tracking-[0.3em] text-white/40 block mb-2 font-black">{label}</label>;
}

export default AdminDashboard;