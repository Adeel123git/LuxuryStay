import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";

export default function StaffDashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tasksRes, requestsRes] = await Promise.all([
          axios.get("/housekeeping"),
          axios.get("/maintenance")
        ]);
        setTasks(tasksRes.data.tasks || []);
        setRequests(requestsRes.data.requests || []);
      } catch (err) {
        console.error("Failed to fetch staff data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleUpdateStatus = async (type, id, status) => {
    try {
      if (type === 'task') {
        await axios.patch(`/housekeeping/${id}`, { status });
      } else {
        await axios.patch(`/maintenance/${id}`, { status });
      }
      fetchData(); // Refresh data to reflect status change
    } catch (err) {
      alert("Failed to update status");
    }
  };

  if (loading) return <div className="p-20 text-center">Loading Staff Portal...</div>;

  return (
    <div className="pt-32 px-10 min-h-screen bg-[#050505] text-[#f5f5f0]">
      <div className="flex justify-between items-end mb-16">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-5xl font-serif">Staff Operations</h1>
          <p className="text-white/30 mt-2 uppercase tracking-[0.3em] text-[10px]">Active Duty • Resource Deployment</p>
        </motion.div>
        <div className="text-right">
          <div className="text-gold text-[10px] tracking-widest uppercase font-black mb-1">{user.role} Authenticated</div>
          <div className="text-[9px] text-white/20 uppercase tracking-widest">ID: {user._id}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
        {/* Housekeeping Section */}
        <section className="bg-white/[0.02] p-10 rounded-[3rem] border border-white/5 relative overflow-hidden backdrop-blur-3xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[60px]"></div>
          <h2 className="text-3xl mb-10 font-serif italic text-gold flex items-center gap-4">
            <span className="text-xl">🧹</span> Housekeeping
          </h2>
          <div className="space-y-6">
            {tasks.length > 0 ? tasks.map(task => (
              <div key={task._id} className="p-8 bg-white/[0.03] rounded-3xl border border-white/5 hover:border-gold/20 transition-all group">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="text-xl font-serif">Room {task.room?.name}</div>
                    <div className="text-[10px] text-gold/60 uppercase tracking-widest mt-1">{task.taskType}</div>
                  </div>
                  <span className={`text-[10px] uppercase font-black tracking-widest px-3 py-1 rounded-full ${
                    task.priority === 'urgent' ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500'
                  }`}>
                    {task.priority}
                  </span>
                </div>
                <div className="flex items-center gap-3 mb-8">
                  <div className={`w-2 h-2 rounded-full animate-pulse ${task.status === 'completed' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                  <span className="text-[10px] uppercase tracking-widest text-white/30">{task.status.replace('_', ' ')}</span>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => handleUpdateStatus('task', task._id, 'in_progress')} className="flex-1 py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-[10px] uppercase font-bold tracking-widest transition-all">Begin Task</button>
                  <button onClick={() => handleUpdateStatus('task', task._id, 'completed')} className="flex-1 py-4 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 rounded-2xl text-[10px] uppercase font-bold tracking-widest transition-all">Finalize</button>
                </div>
              </div>
            )) : <div className="p-20 text-center text-white/5 italic text-2xl font-serif">Area secured. No tasks pending.</div>}
          </div>
        </section>

        {/* Maintenance Section */}
        <section className="bg-white/[0.02] p-10 rounded-[3rem] border border-white/5 relative overflow-hidden backdrop-blur-3xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[60px]"></div>
          <h2 className="text-3xl mb-10 font-serif italic text-gold flex items-center gap-4">
            <span className="text-xl">🔧</span> Maintenance
          </h2>
          <div className="space-y-6">
            {requests.length > 0 ? requests.map(req => (
              <div key={req._id} className="p-8 bg-white/[0.03] rounded-3xl border border-white/5 hover:border-gold/20 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-xl font-serif">Room {req.room?.name}</div>
                  <span className="text-[10px] text-white/20 uppercase tracking-widest font-black">{req.category}</span>
                </div>
                <p className="text-sm text-white/60 mb-8 leading-relaxed italic">"{req.issueDescription}"</p>
                <div className="flex justify-between items-end">
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] uppercase text-white/20">Reported By</span>
                    <span className="text-xs text-white/60 font-serif">{req.reportedBy?.name || "Guest System"}</span>
                  </div>
                  <button onClick={() => handleUpdateStatus('maintenance', req._id, 'resolved')} className="px-8 py-3 bg-gold/10 text-gold hover:bg-gold rounded-2xl text-[10px] uppercase font-black tracking-widest transition-all hover:text-obsidian">Resolve Incident</button>
                </div>
              </div>
            )) : <div className="p-20 text-center text-white/5 italic text-2xl font-serif">Infrastructure health is optimal.</div>}
          </div>
        </section>
      </div>
    </div>
  );
}
