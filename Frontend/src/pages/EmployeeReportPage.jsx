import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { FaFileDownload, FaUserCircle, FaSearch, FaCalendarDay, FaClipboardList } from "react-icons/fa";

const EmployeeReportPage = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const token = localStorage.getItem("token");

  // --- FETCH REAL REPORTS FROM BACKEND ---
  const fetchAllReports = async () => {
    try {
      setLoading(true);
      // Backend API call: Sabhi employees ki reports fetch karne ke liye
      const res = await axios.get("http://localhost:5000/api/report/all", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReports(res.data);
    } catch (err) {
      console.error("Fetch Error:", err);
      // Error handling: Agar data nahi milta toh empty state dikhayega
      toast.error("Failed to sync staff reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchAllReports();
  }, [token]);

  // Search Filter Logic
  const filteredReports = reports.filter(report => 
    report.employeeId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.department?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center font-black text-[#D4AF37] animate-pulse uppercase tracking-[0.3em]">Accessing Database...</div>;

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-4 sm:p-8 font-sans text-[#333333]">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER & EXPORT */}
        <div className="mb-8 border-b border-[#D4AF37]/30 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black italic tracking-tight text-gray-800 uppercase leading-none">
              Staff Work <span className="text-[#D4AF37]">Reports</span>
            </h2>
            <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em] mt-2">Executive Audit Log</p>
          </div>
          <button className="w-full md:w-auto bg-black text-[#D4AF37] px-6 py-3 rounded-xl text-[10px] font-black uppercase flex items-center justify-center gap-2 shadow-lg shadow-black/10 active:scale-95 transition-all">
            <FaFileDownload /> Export CSV / PDF
          </button>
        </div>

        {/* SEARCH BAR */}
        <div className="mb-6 relative group">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#D4AF37] transition-colors" />
          <input 
            type="text" 
            placeholder="Search by Executive Name or Department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-xs font-semibold shadow-sm focus:ring-2 focus:ring-[#D4AF37]/20 focus:border-[#D4AF37] outline-none transition-all"
          />
        </div>

        {/* DATA SECTION */}
        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
          
          {/* DESKTOP TABLE VIEW */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 text-gray-400 border-b border-gray-50">
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Executive</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Dept</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Submission Date</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Work Accomplished</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredReports.map((report) => (
                  <tr key={report._id} className="hover:bg-gray-50/30 transition-colors group">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-[#D4AF37] border border-gray-200">
                        <FaUserCircle size={20} />
                      </div>
                      <span className="text-sm font-bold text-gray-800 uppercase tracking-tight">{report.employeeId?.name || "N/A"}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] text-[9px] font-black uppercase">
                        {report.employeeId?.department || "General"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-gray-400 font-bold">
                      {new Date(report.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4 max-w-md">
                      <p className="text-xs text-gray-600 font-medium leading-relaxed italic truncate group-hover:whitespace-normal group-hover:overflow-visible transition-all">
                        "{report.workReport || "No details provided"}"
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE CARD VIEW */}
          <div className="lg:hidden divide-y divide-gray-100">
            {filteredReports.map((report) => (
              <div key={report._id} className="p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-[#D4AF37] font-black shadow-md">
                      {report.employeeId?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-gray-800 uppercase italic">{report.employeeId?.name}</h4>
                      <p className="text-[9px] font-black text-[#D4AF37] uppercase">{report.employeeId?.department}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-bold text-gray-400 uppercase flex items-center gap-1">
                      <FaCalendarDay size={8} /> {new Date(report.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-2xl border-l-4 border-[#D4AF37] shadow-inner">
                  <p className="text-[9px] font-black text-gray-400 uppercase mb-2 flex items-center gap-1">
                    <FaClipboardList size={10} /> Accomplishments:
                  </p>
                  <p className="text-xs text-gray-600 font-medium leading-relaxed italic">
                    {report.workReport}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredReports.length === 0 && (
            <div className="text-center py-20 px-4">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-200">
                 <FaClipboardList size={30} />
              </div>
              <p className="text-gray-400 font-black uppercase text-xs tracking-widest">No reports found in the archive.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeReportPage;