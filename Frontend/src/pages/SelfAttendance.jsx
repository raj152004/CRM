// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { FaHistory, FaCalendarCheck, FaClock, FaSignOutAlt } from "react-icons/fa";

// const SelfAttendance = () => {
//   const [logs, setLogs] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // --- FETCH LIVE DATA FROM BACKEND ---
//   useEffect(() => {
//     const fetchMyAttendance = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         // Backend API ka endpoint jahan se self attendance aayegi
//         const res = await axios.get("http://localhost:5000/api/attendance/my-logs", {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         setLogs(res.data);
//       } catch (err) {
//         console.error("Failed to fetch attendance logs", err);
//         // Agar API error de, toh hum empty list dikhayenge
//         setLogs([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMyAttendance();
//   }, []);

//   // --- DYNAMIC STATS CALCULATION ---
//   const presentCount = logs.filter(log => log.status === 'Present').length;
//   const lateCount = logs.filter(log => log.status === 'Late').length;
//   const absentCount = logs.filter(log => log.status === 'Absent').length;
//   const halfDayCount = logs.filter(log => log.status === 'Half Day').length;

//   if (loading) {
//     return <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center font-black text-[#D4AF37] animate-pulse text-xs uppercase tracking-widest">Fetching Vault Records...</div>;
//   }

//   return (
//     <div className="min-h-screen bg-[#F5F5F5] font-sans">
//       {/* HEADER */}
//       <div className="mb-8 border-b border-[#D4AF37]/30 pb-4">
//         <h2 className="text-2xl font-black italic tracking-tight text-gray-800 uppercase">
//           Attendance <span className="text-[#D4AF37]">Vault</span>
//         </h2>
//         <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">Your Personal Log History</p>
//       </div>

//       {/* DYNAMIC STATS */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
//         <div className="bg-white p-4 rounded-2xl shadow-sm border-t-4 border-green-500 text-center transition-all hover:shadow-md hover:-translate-y-1">
//           <h4 className="text-2xl font-black text-gray-800">{presentCount}</h4>
//           <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Present</p>
//         </div>
//         <div className="bg-white p-4 rounded-2xl shadow-sm border-t-4 border-orange-500 text-center transition-all hover:shadow-md hover:-translate-y-1">
//           <h4 className="text-2xl font-black text-gray-800">{lateCount}</h4>
//           <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Late</p>
//         </div>
//         <div className="bg-white p-4 rounded-2xl shadow-sm border-t-4 border-blue-500 text-center transition-all hover:shadow-md hover:-translate-y-1">
//           <h4 className="text-2xl font-black text-gray-800">{halfDayCount}</h4>
//           <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Half Day</p>
//         </div>
//         <div className="bg-white p-4 rounded-2xl shadow-sm border-t-4 border-red-500 text-center transition-all hover:shadow-md hover:-translate-y-1">
//           <h4 className="text-2xl font-black text-gray-800">{absentCount}</h4>
//           <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Absent</p>
//         </div>
//       </div>

//       {/* LOGS LIST */}
//       <div className="bg-white rounded-[2rem] p-5 sm:p-8 shadow-sm border border-gray-100">
//         <h3 className="text-xs font-black uppercase text-gray-400 flex items-center gap-2 mb-6">
//           <FaHistory className="text-[#D4AF37]" /> Recent Activity
//         </h3>
        
//         <div className="space-y-4">
//           {logs.length > 0 ? (
//             logs.map((log) => (
//               <div key={log._id || log.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors border-l-4 border-[#D4AF37]">
//                 <div className="flex items-center gap-3 mb-3 sm:mb-0">
//                   <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#D4AF37]">
//                     <FaCalendarCheck size={18} />
//                   </div>
//                   <div>
//                     <h4 className="text-sm font-bold text-gray-800 uppercase tracking-tight">{log.date}</h4>
//                     <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase ${
//                       log.status === 'Present' ? 'bg-green-100 text-green-600' : 
//                       log.status === 'Late' ? 'bg-orange-100 text-orange-600' : 
//                       log.status === 'Half Day' ? 'bg-blue-100 text-blue-600' : 
//                       'bg-red-100 text-red-600'
//                     }`}>
//                       {log.status}
//                     </span>
//                   </div>
//                 </div>
                
//                 <div className="flex gap-6 w-full sm:w-auto justify-between sm:justify-end">
//                   <div className="text-center sm:text-right">
//                     <p className="text-[9px] font-black text-gray-400 uppercase flex items-center gap-1"><FaClock /> In</p>
//                     <p className="text-xs font-bold text-gray-800">{log.punchIn || "--:--"}</p>
//                   </div>
//                   <div className="text-center sm:text-right">
//                     <p className="text-[9px] font-black text-gray-400 uppercase flex items-center gap-1"><FaSignOutAlt /> Out</p>
//                     <p className="text-xs font-bold text-gray-800">{log.punchOut || "--:--"}</p>
//                   </div>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <div className="text-center py-10 bg-gray-50/50 rounded-2xl border-2 border-dashed border-gray-200">
//               <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest">No attendance records found</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SelfAttendance;
import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaHistory, FaCalendarCheck, FaClock, FaSignOutAlt, FaSync } from "react-icons/fa";

const SelfAttendance = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- FETCH LIVE DATA FROM BACKEND ---
  const fetchMyAttendance = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      
      // POSTMAN KE HISAAB SE: Attendance history ke liye hum ye route use kar rahe hain
      // Agar aapne backend mein 'all-logs' ka route banaya hai toh wo yahan change karein
      // Abhi ke liye hum late-requests aur attendance records sync kar rahe hain
      const res = await axios.get("http://localhost:5000/api/attendance/late-requests", {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setLogs(res.data);
    } catch (err) {
      console.error("Failed to fetch attendance logs", err);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyAttendance();
  }, []);

  // --- DYNAMIC STATS CALCULATION ---
  // Backend se milne wale status ke according mapping
  const presentCount = logs.filter(log => log.status === 'Present' || !log.isLate).length;
  const lateCount = logs.filter(log => log.isLate === true).length;
  const pendingRequests = logs.filter(log => log.lateStatus === 'pending').length;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#D4AF37] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="font-black text-[#D4AF37] text-xs uppercase tracking-widest animate-pulse">
          Syncing Vault Records...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans p-4 sm:p-8">
      {/* HEADER */}
      <div className="mb-8 border-b border-[#D4AF37]/30 pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black italic tracking-tight text-gray-800 uppercase leading-none">
            Attendance <span className="text-[#D4AF37]">Vault</span>
          </h2>
          <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em] mt-1">Your Personal Log History</p>
        </div>
        <button onClick={fetchMyAttendance} className="p-2 text-[#D4AF37] hover:rotate-180 transition-all duration-500">
          <FaSync size={18} />
        </button>
      </div>

      {/* DYNAMIC STATS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
        <div className="bg-white p-4 rounded-2xl shadow-sm border-t-4 border-green-500 text-center transition-all hover:shadow-md">
          <h4 className="text-2xl font-black text-gray-800">{presentCount}</h4>
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Total Days</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border-t-4 border-orange-500 text-center transition-all hover:shadow-md">
          <h4 className="text-2xl font-black text-gray-800">{lateCount}</h4>
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Late Logs</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border-t-4 border-blue-500 text-center transition-all hover:shadow-md">
          <h4 className="text-2xl font-black text-gray-800">{pendingRequests}</h4>
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Pending Approval</p>
        </div>
      </div>

      {/* LOGS LIST */}
      <div className="bg-white rounded-[2rem] p-5 sm:p-8 shadow-sm border border-gray-100">
        <h3 className="text-xs font-black uppercase text-gray-400 flex items-center gap-2 mb-6">
          <FaHistory className="text-[#D4AF37]" /> Recent Activity
        </h3>
        
        <div className="space-y-4">
          {logs.length > 0 ? (
            logs.map((log) => (
              <div key={log._id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-md transition-all border-l-4 border-[#D4AF37]">
                <div className="flex items-center gap-3 mb-3 sm:mb-0">
                  <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#D4AF37]">
                    <FaCalendarCheck size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-800 uppercase tracking-tight">{log.date}</h4>
                    <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase ${
                      log.lateStatus === 'approved' ? 'bg-green-100 text-green-600' : 
                      log.isLate ? 'bg-orange-100 text-orange-600' : 
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {log.isLate ? `Late (${log.lateStatus || 'pending'})` : 'Regular'}
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-6 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0">
                  <div className="text-center sm:text-right">
                    <p className="text-[9px] font-black text-gray-400 uppercase flex items-center gap-1"><FaClock className="text-[#D4AF37]" /> In</p>
                    <p className="text-xs font-bold text-gray-800">{log.punchInTime || "--:--"}</p>
                  </div>
                  <div className="text-center sm:text-right">
                    <p className="text-[9px] font-black text-gray-400 uppercase flex items-center gap-1"><FaSignOutAlt className="text-[#D4AF37]" /> Out</p>
                    <p className="text-xs font-bold text-gray-800">{log.punchOutTime || "--:--"}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 bg-gray-50/50 rounded-2xl border-2 border-dashed border-gray-200">
              <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest">No live logs in the vault yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SelfAttendance;