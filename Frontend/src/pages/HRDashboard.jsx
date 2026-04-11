import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import {
  PieChart, Pie, Cell, Tooltip, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer,
} from "recharts";
import { useAuth } from "../context/AuthContext";
import { FaUsers, FaTasks, FaChartLine, FaClipboardList, FaSyncAlt } from "react-icons/fa";

// Executive Palette
const COLORS = ["#D4AF37", "#AA8C2C", "#333333"]; 
const smokeWhite = "bg-[#F5F5F5]";
const metallicGold = "text-[#D4AF37]";

const AdminDashboard = () => {
  const { user } = useAuth();
  const [counts, setCounts] = useState({ employees: 0, tasks: 0 });
  const [recentTasks, setRecentTasks] = useState([]);
  const [performance, setPerformance] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      // Parallel Data Fetching
      const [empRes, taskRes, recentTaskRes, perfRes] = await Promise.all([
        axios.get("/employees/count", { headers }).catch(() => ({ data: { count: 0 } })),
        axios.get("/tasks/count", { headers }).catch(() => ({ data: { count: 0 } })),
        axios.get("/tasks/recent", { headers }).catch(() => ({ data: [] })),
        axios.get("/employees/performance", { headers }).catch(() => ({ data: { performance: [] } }))
      ]);

      const trimmedPerformance = (perfRes?.data?.performance || []).map((emp) => ({
        ...emp,
        shortName: emp.employeeName.length > 10 ? emp.employeeName.slice(0, 10) + "..." : emp.employeeName,
      }));

      setCounts({ employees: empRes?.data?.count || 0, tasks: taskRes?.data?.count || 0 });
      setRecentTasks(recentTaskRes?.data || []);
      setPerformance(trimmedPerformance);
    } catch (error) {
      console.error("🔴 Dashboard Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const pieData = [
    { name: "Completed", value: performance.reduce((acc, e) => acc + (e.completed || 0), 0) },
    { name: "Pending", value: performance.reduce((acc, e) => acc + (e.pending || 0), 0) },
    { name: "Delayed", value: performance.reduce((acc, e) => acc + (e.delayed || 0), 0) },
  ];

  if (loading) return (
    <div className={`min-h-screen ${smokeWhite} flex items-center justify-center`}>
      <div className="flex flex-col items-center gap-4">
        <FaSyncAlt className="animate-spin text-[#D4AF37] text-4xl" />
        <p className="font-black uppercase tracking-[0.3em] text-gray-400 text-xs">Syncing Authority Data...</p>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${smokeWhite} p-4 sm:p-8 font-sans`}>
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <div className="mb-10 border-b border-[#D4AF37]/30 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-gray-800 uppercase italic">
              Control <span className={metallicGold}>Center</span>
            </h2>
            <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em] mt-1">Live Operational Intelligence</p>
          </div>
          <button onClick={fetchData} className="flex items-center gap-2 bg-black text-[#D4AF37] px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all">
            <FaSyncAlt /> Refresh
          </button>
        </div>

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border-l-8 border-black flex items-center gap-5 group hover:shadow-md transition-all">
            <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center text-[#D4AF37] text-2xl shadow-xl">
              <FaUsers />
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Executives</p>
              <h3 className="text-3xl font-black text-gray-900">{counts.employees}</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] shadow-sm border-l-8 border-[#D4AF37] flex items-center gap-5 group hover:shadow-md transition-all">
            <div className="w-14 h-14 bg-[#D4AF37] rounded-2xl flex items-center justify-center text-white text-2xl shadow-xl">
              <FaTasks />
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Global Assignments</p>
              <h3 className="text-3xl font-black text-gray-900">{counts.tasks}</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] shadow-sm border-l-8 border-gray-300 flex items-center gap-5 lg:col-span-1 sm:col-span-2 group hover:shadow-md transition-all">
            <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 text-2xl shadow-xl">
              <FaChartLine />
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Efficiency Rate</p>
              <h3 className="text-3xl font-black text-gray-900">84%</h3>
            </div>
          </div>
        </div>

        {/* CHARTS SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Task Status Pie */}
          <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#D4AF37] rounded-full"></span> Status Distribution
            </h4>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} dataKey="value" stroke="none" paddingAngle={5}>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Performance Bar Chart */}
          <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-black rounded-full"></span> Comparative Performance
            </h4>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={performance} margin={{ bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="shortName" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                <Tooltip cursor={{ fill: '#F5F5F5' }} />
                <Bar dataKey="completed" stackId="a" fill="#333333" radius={[0, 0, 0, 0]} />
                <Bar dataKey="pending" stackId="a" fill="#D4AF37" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* LISTS SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Recent Tasks */}
          <div className="lg:col-span-5 bg-white rounded-[2.5rem] p-6 shadow-sm border border-gray-100 h-full">
            <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
              <FaClipboardList className="text-[#D4AF37]" /> Latest Dispatch
            </h4>
            <div className="space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
              {recentTasks.length > 0 ? recentTasks.map((task, index) => (
                <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                  <div className="max-w-[60%]">
                    <p className="text-xs font-bold text-gray-800 uppercase truncate">{task.title}</p>
                    <p className="text-[9px] font-bold text-[#D4AF37] uppercase tracking-tighter">To: {task.assignedTo?.name || "N/A"}</p>
                  </div>
                  <span className={`text-[8px] font-black px-2.5 py-1 rounded-full uppercase border ${
                    task.status === 'completed' ? 'bg-green-50 text-green-600 border-green-200' : 'bg-orange-50 text-orange-600 border-orange-200'
                  }`}>
                    {task.status}
                  </span>
                </div>
              )) : (
                <p className="text-center text-gray-400 text-xs py-10 italic">No recent logs found.</p>
              )}
            </div>
          </div>

          {/* Performance Rankings */}
          <div className="lg:col-span-7 bg-white rounded-[2.5rem] p-6 shadow-sm border border-gray-100">
            <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
              <FaChartLine className="text-black" /> Executive Performance
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-50">
                    <th className="pb-4">Executive</th>
                    <th className="pb-4">Done</th>
                    <th className="pb-4">Wait</th>
                    <th className="pb-4 text-right">Trend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {performance.map((item, idx) => (
                    <tr key={idx} className="group hover:bg-gray-50/50 transition-colors">
                      <td className="py-4">
                        <p className="text-xs font-black text-gray-800 uppercase">{item.employeeName}</p>
                      </td>
                      <td className="py-4 text-xs font-black text-green-600">{item.completed}</td>
                      <td className="py-4 text-xs font-black text-orange-400">{item.pending}</td>
                      <td className="py-4 text-right">
                        <div className="h-1.5 w-16 bg-gray-100 rounded-full ml-auto overflow-hidden">
                          <div 
                            className="h-full bg-[#D4AF37]" 
                            style={{ width: `${(item.completed / (item.completed + item.pending || 1)) * 100}%` }}
                          ></div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;