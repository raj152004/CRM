import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaHistory, FaCalendarCheck, FaClock, FaSignOutAlt } from "react-icons/fa";

const SelfAttendance = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- FETCH LIVE DATA FROM BACKEND ---
  useEffect(() => {
    const fetchMyAttendance = async () => {
      try {
        const token = localStorage.getItem("token");
        // Backend API ka endpoint jahan se self attendance aayegi
        const res = await axios.get("http://localhost:5000/api/attendance/my-logs", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLogs(res.data);
      } catch (err) {
        console.error("Failed to fetch attendance logs", err);
        // Agar API error de, toh hum empty list dikhayenge
        setLogs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMyAttendance();
  }, []);

  // --- DYNAMIC STATS CALCULATION ---
  const presentCount = logs.filter(log => log.status === 'Present').length;
  const lateCount = logs.filter(log => log.status === 'Late').length;
  const absentCount = logs.filter(log => log.status === 'Absent').length;
  const halfDayCount = logs.filter(log => log.status === 'Half Day').length;

  if (loading) {
    return <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center font-black text-[#D4AF37] animate-pulse text-xs uppercase tracking-widest">Fetching Vault Records...</div>;
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans">
      {/* HEADER */}
      <div className="mb-8 border-b border-[#D4AF37]/30 pb-4">
        <h2 className="text-2xl font-black italic tracking-tight text-gray-800 uppercase">
          Attendance <span className="text-[#D4AF37]">Vault</span>
        </h2>
        <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">Your Personal Log History</p>
      </div>

      {/* DYNAMIC STATS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-white p-4 rounded-2xl shadow-sm border-t-4 border-green-500 text-center transition-all hover:shadow-md hover:-translate-y-1">
          <h4 className="text-2xl font-black text-gray-800">{presentCount}</h4>
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Present</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border-t-4 border-orange-500 text-center transition-all hover:shadow-md hover:-translate-y-1">
          <h4 className="text-2xl font-black text-gray-800">{lateCount}</h4>
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Late</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border-t-4 border-blue-500 text-center transition-all hover:shadow-md hover:-translate-y-1">
          <h4 className="text-2xl font-black text-gray-800">{halfDayCount}</h4>
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Half Day</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border-t-4 border-red-500 text-center transition-all hover:shadow-md hover:-translate-y-1">
          <h4 className="text-2xl font-black text-gray-800">{absentCount}</h4>
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Absent</p>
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
              <div key={log._id || log.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors border-l-4 border-[#D4AF37]">
                <div className="flex items-center gap-3 mb-3 sm:mb-0">
                  <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#D4AF37]">
                    <FaCalendarCheck size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-800 uppercase tracking-tight">{log.date}</h4>
                    <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase ${
                      log.status === 'Present' ? 'bg-green-100 text-green-600' : 
                      log.status === 'Late' ? 'bg-orange-100 text-orange-600' : 
                      log.status === 'Half Day' ? 'bg-blue-100 text-blue-600' : 
                      'bg-red-100 text-red-600'
                    }`}>
                      {log.status}
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-6 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="text-center sm:text-right">
                    <p className="text-[9px] font-black text-gray-400 uppercase flex items-center gap-1"><FaClock /> In</p>
                    <p className="text-xs font-bold text-gray-800">{log.punchIn || "--:--"}</p>
                  </div>
                  <div className="text-center sm:text-right">
                    <p className="text-[9px] font-black text-gray-400 uppercase flex items-center gap-1"><FaSignOutAlt /> Out</p>
                    <p className="text-xs font-bold text-gray-800">{log.punchOut || "--:--"}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 bg-gray-50/50 rounded-2xl border-2 border-dashed border-gray-200">
              <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest">No attendance records found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SelfAttendance;