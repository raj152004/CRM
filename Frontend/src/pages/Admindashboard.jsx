// import React, { useEffect, useState } from "react";
// // import axios from "axios";
// import axios from "../api/axios";

// import {
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";
// import { useAuth } from "../context/AuthContext";

// const COLORS = ["#28a745", "#dba400ff", "#dc3545"];

// const AdminDashboard = () => {
//   console.log("Rendering Admin Dashboard");
//   const { user } = useAuth();
//   const [counts, setCounts] = useState({
//     employees: 0,
//     tasks: 0,
//     // customers: 0,
//   });
//   const [recentTasks, setRecentTasks] = useState([]);
//   const [performance, setPerformance] = useState([]);
//   // const [customerSummary, setCustomerSummary] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // const token = user?.token;

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         let empRes = {};
//         let taskRes = {};
//         let recentTaskRes = {};
//         let perfRes = {};

//         try {
//           empRes = await axios.get("/employees/count", {
//             headers: { Authorization: `Bearer ${token}` },
//           });
//           console.log("✅ Employee count:", empRes.data);
//         } catch (err) {
//           console.error("❌ Employee count error", err);
//         }

//         try {
//           taskRes = await axios.get("/tasks/count", {
//             headers: { Authorization: `Bearer ${token}` },
//           });
//           console.log("✅ Task count:", taskRes.data);
//         } catch (err) {
//           console.error("❌ Task count error", err);
//         }

//         try {
//           recentTaskRes = await axios.get("/tasks/recent", {
//             headers: { Authorization: `Bearer ${token}` },
//           });
//           console.log("✅ Recent tasks:", recentTaskRes.data);
//         } catch (err) {
//           console.error("❌ Recent tasks error", err);
//         }

//         try {
//           perfRes = await axios.get("/employees/performance", {
//             headers: { Authorization: `Bearer ${token}` },
//           });
//           console.log("✅ Performance:", perfRes.data);
//         } catch (err) {
//           console.error("❌ Performance error", err);
//         }

//         const trimmedPerformance = (perfRes?.data?.performance || []).map(
//           (emp) => ({
//             ...emp,
//             shortName:
//               emp.employeeName.length > 10
//                 ? emp.employeeName.slice(0, 10) + "..."
//                 : emp.employeeName,
//           })
//         );

//         setCounts({
//           employees: empRes?.data?.count || 0,
//           tasks: taskRes?.data?.count || 0,
//         });

//         setRecentTasks(recentTaskRes?.data || []);
//         setPerformance(trimmedPerformance);
//         setLoading(false);
//       } catch (error) {
//         console.error("🔴 Fatal dashboard error:", error);
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const pieData = [
//     {
//       name: "Completed",
//       value: performance.reduce((acc, e) => acc + (e.completed || 0), 0),
//     },
//     {
//       name: "Pending",
//       value: performance.reduce((acc, e) => acc + (e.pending || 0), 0),
//     },
//     {
//       name: "Delayed",
//       value: performance.reduce((acc, e) => acc + (e.delayed || 0), 0),
//     },
//   ];

//   if (loading) return <p>Loading dashboard...</p>;

//   console.log("recentTasks typeof:", typeof recentTasks);
//   console.log("recentTasks isArray:", Array.isArray(recentTasks));
//   console.log("recentTasks data:", recentTasks);

//   return (
//     <div className="admin-dashboard">
//       {/* <h2 className="dashboard-heading">Welcome, {user?.name}</h2> */}

//       {/* Summary Cards */}
//       <div className="dashboard-cards">
//         <div className="card">
//           <h3>Total Employees</h3>
//           <p>{counts.employees}</p>
//         </div>
//         <div className="card">
//           <h3>Total Tasks</h3>
//           <p>{counts.tasks}</p>
//         </div>
//         {/* <div className="card">
//           <h3>Total Customers</h3>
//           <p>{counts.customers}</p>
//         </div> */}
//       </div>

//       {/* Text-Based Sections */}
//       <div className="dashboard-sections">
//         <div className="dashboard-section">
//           <h4>Recent Tasks</h4>
//           <ul>
//             {recentTasks && recentTasks.length > 0 ? (
//               recentTasks.map((task, index) => (
//                 <li key={index}>
//                   {task.title} - Assigned to {task.assignedTo?.name || "N/A"} -{" "}
//                   {task.status}
//                 </li>
//               ))
//             ) : (
//               <li>No recent tasks available.</li>
//             )}
//           </ul>
//         </div>

//         <div className="dashboard-section">
//           <h4>Employee Performance</h4>
//           <ul>
//             {performance.map((item, idx) => (
//               <li key={idx}>
//                 <strong>{item.employeeName || `Employee ${idx + 1}`}</strong>:{" "}
//                 {item.completed} Completed, {item.pending} Pending
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* <div className="dashboard-section">
//           <h4>Customer Summary</h4>
//           <ul>
//             {Array.isArray(customerSummary)
//               ? customerSummary.map((item, index) => (
//                   <li key={index}>{item}</li>
//                 ))
//               : Object.entries(customerSummary).map(([k, v]) => (
//                   <li key={k}>
//                     {k}: {v}
//                   </li>
//                 ))}
//           </ul>
//         </div> */}
//       </div>

//       {/* Charts Section */}
//       <div
//         style={{
//           marginTop: "3rem",
//           display: "flex",
//           gap: "2rem",
//           flexWrap: "wrap",
//         }}
//       >
//         <div
         
//           className="dashboard-section chart-box"
//         >
//           <h4>Task Status Distribution</h4>
//           <ResponsiveContainer width="100%" height={250}>
//             <PieChart>
//               <Pie
//                 data={pieData}
//                 cx="50%"
//                 cy="50%"
//                 labelLine={false}
//                 outerRadius={80}
//                 dataKey="value"
//                 label
//               >
//                 {pieData.map((entry, index) => (
//                   <Cell key={`cell-${index}`} fill={COLORS[index]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//             </PieChart>
//           </ResponsiveContainer>
//         </div>

//         <div
        
//           className="dashboard-section chart-box"
//         >
//           <h4>Employee Performance Stats</h4>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart
//               data={performance}
//               margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
//             >
//               {/* Rotate and resize X-axis labels */}
//               <XAxis
//                 dataKey="shortName"
//                 angle={-45}
//                 textAnchor="end"
//                 interval={0}
//                 height={50}
//               />
//               <YAxis tickFormatter={(value) => Math.floor(value)}/>
//               <Tooltip
//                 formatter={(value, name) => [value, name]}
//                 labelFormatter={(label, payload) => {
//                   const fullName = payload?.[0]?.payload?.employeeName;
//                   return fullName || label;
//                 }}
//               />
//               <Legend verticalAlign="top" height={36} />
//               <Bar dataKey="completed" stackId="a" fill="#4caf50" />
//               <Bar dataKey="delayed" stackId="a" fill="#f44336" />
//               <Bar dataKey="pending" stackId="a" fill="#dba400ff" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;
import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import {
  PieChart, Pie, Cell, Tooltip, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer,
} from "recharts";
import { useAuth } from "../context/AuthContext";
import { FaUsers, FaTasks, FaCheckCircle, FaRegClock, FaTrophy } from "react-icons/fa";

// Premium Theme Colors
const CHART_COLORS = {
  completed: "#D4AF37", // Metallic Gold
  pending: "#E5E7EB",   // Soft Gray
  delayed: "#333333"    // Dark Charcoal
};

const AdminDashboard = () => {
  const { user } = useAuth();
  const [counts, setCounts] = useState({ employees: 0, tasks: 0 });
  const [recentTasks, setRecentTasks] = useState([]);
  const [performance, setPerformance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const [empRes, taskRes, recentTaskRes, perfRes] = await Promise.all([
          axios.get("/employees/count", { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: { count: 0 } })),
          axios.get("/tasks/count", { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: { count: 0 } })),
          axios.get("/tasks/recent", { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: [] })),
          axios.get("/employees/performance", { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: { performance: [] } }))
        ]);

        const trimmedPerformance = (perfRes?.data?.performance || []).map((emp) => ({
          ...emp,
          shortName: emp.employeeName.length > 10 ? emp.employeeName.slice(0, 10) + "..." : emp.employeeName,
          total: (emp.completed || 0) + (emp.pending || 0) + (emp.delayed || 0)
        }));

        setCounts({
          employees: empRes?.data?.count || 0,
          tasks: taskRes?.data?.count || 0,
        });

        setRecentTasks(recentTaskRes?.data || []);
        setPerformance(trimmedPerformance);
        setLoading(false);
      } catch (error) {
        console.error("Fatal dashboard error:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Derived Data for Summary Cards
  const totalCompleted = performance.reduce((acc, e) => acc + (e.completed || 0), 0);
  const totalPending = performance.reduce((acc, e) => acc + (e.pending || 0), 0);
  const totalDelayed = performance.reduce((acc, e) => acc + (e.delayed || 0), 0);

  const pieData = [
    { name: "Completed", value: totalCompleted },
    { name: "Pending", value: totalPending },
    { name: "Delayed", value: totalDelayed },
  ];

  if (loading) return (
    <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-[#D4AF37]/30 border-t-[#D4AF37] rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-4 md:p-8 font-sans text-[#333333] animate-in fade-in duration-700">
      
      {/* HEADER */}
      <div className="mb-10">
        <h2 className="text-4xl font-black text-[#333333] tracking-tight">
          Executive <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] to-[#D4AF37]">Overview</span>
        </h2>
        <p className="text-gray-500 text-xs font-bold tracking-[0.2em] uppercase mt-2">
          Real-time Operations Dashboard
        </p>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { title: "Total Employees", value: counts.employees, icon: <FaUsers />, color: "text-[#D4AF37]", bg: "bg-[#D4AF37]/10" },
          { title: "Total Tasks", value: counts.tasks, icon: <FaTasks />, color: "text-[#333333]", bg: "bg-gray-100" },
          { title: "Completed Tasks", value: totalCompleted, icon: <FaCheckCircle />, color: "text-[#D4AF37]", bg: "bg-[#D4AF37]/10" },
          { title: "Pending Tasks", value: totalPending, icon: <FaRegClock />, color: "text-gray-500", bg: "bg-gray-200/50" }
        ].map((card, idx) => (
          <div key={idx} className="bg-white rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(212,175,55,0.1)] transition-all duration-300 group">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-4 rounded-2xl ${card.bg} ${card.color} group-hover:scale-110 transition-transform duration-300`}>
                {React.cloneElement(card.icon, { size: 24 })}
              </div>
            </div>
            <h3 className="text-4xl font-black text-[#333333] mb-1">{card.value}</h3>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{card.title}</p>
          </div>
        ))}
      </div>

      {/* CHARTS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        {/* BAR CHART */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-lg font-bold text-[#333333]">Performance Metrics</h4>
            <span className="px-4 py-1 bg-gray-50 text-gray-500 rounded-full text-[10px] font-bold uppercase tracking-widest border border-gray-100">Live Data</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performance} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
              <XAxis dataKey="shortName" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
              <Tooltip 
                cursor={{ fill: '#F9FAFB' }}
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
              />
              <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />
              <Bar dataKey="completed" name="Completed" stackId="a" fill={CHART_COLORS.completed} radius={[0, 0, 4, 4]} />
              <Bar dataKey="pending" name="Pending" stackId="a" fill={CHART_COLORS.pending} />
              <Bar dataKey="delayed" name="Delayed" stackId="a" fill={CHART_COLORS.delayed} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col">
          <h4 className="text-lg font-bold text-[#333333] mb-4">Task Distribution</h4>
          <div className="flex-1 flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={Object.values(CHART_COLORS)[index]} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {/* Custom Legend for Pie */}
          <div className="flex justify-center gap-4 mt-4">
            {pieData.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: Object.values(CHART_COLORS)[idx] }}></div>
                <span className="text-xs font-medium text-gray-500">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: TABLE & PROGRESS BARS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* RECENT TASKS TABLE */}
        <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <h4 className="text-lg font-bold text-[#333333] mb-6">Recent Assignments</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="pb-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Task Title</th>
                  <th className="pb-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Assigned To</th>
                  <th className="pb-4 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentTasks && recentTasks.length > 0 ? (
                  recentTasks.slice(0, 5).map((task, index) => (
                    <tr key={index} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="py-4 text-sm font-bold text-[#333333]">{task.title}</td>
                      <td className="py-4 text-sm text-gray-500">{task.assignedTo?.name || "Unassigned"}</td>
                      <td className="py-4 text-right">
                        <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                          task.status === "Completed" 
                            ? "bg-[#D4AF37]/10 text-[#B8860B]" 
                            : "bg-gray-100 text-gray-500"
                        }`}>
                          {task.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="py-8 text-center text-sm text-gray-400 italic">No recent tasks available.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* EMPLOYEE LEADERBOARD (Progress Bars) */}
        <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <FaTrophy className="text-[#D4AF37]" size={20} />
            <h4 className="text-lg font-bold text-[#333333]">Top Performers</h4>
          </div>
          <div className="space-y-6">
            {performance.slice(0, 5).map((item, idx) => {
              const total = item.total || 1; // Prevent division by zero
              const percentage = Math.round((item.completed / total) * 100) || 0;
              
              return (
                <div key={idx} className="group">
                  <div className="flex justify-between items-end mb-2">
                    <div>
                      <span className="text-sm font-bold text-[#333333] block">{item.employeeName}</span>
                      <span className="text-[10px] text-gray-400 uppercase tracking-wider">{item.completed} Completed / {item.pending} Pending</span>
                    </div>
                    <span className="text-sm font-black text-[#D4AF37]">{percentage}%</span>
                  </div>
                  {/* Custom Progress Bar */}
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#B8860B] to-[#D4AF37] rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;