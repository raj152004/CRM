import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import { format } from "date-fns";

const FollowUpPage = () => {
  const { user } = useAuth();
  const [followUps, setFollowUps] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFollowUps();
  }, []);

  const fetchFollowUps = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/followups", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFollowUps(res.data);
    } catch (error) {
      console.error("Error fetching follow ups:", error);
      toast.error("Failed to load follow-ups");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/followups/${id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      toast.success(`Marked as ${newStatus}`, {
        style: { border: '1px solid #D4AF37', color: '#333' }
      });
      fetchFollowUps(); // Refresh the list
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  // Safe search logic handling populated leads
  const filteredFollowUps = followUps.filter((item) => {
    if (!item.lead) return false;
    const name = item.lead.name?.toString().toLowerCase() || "";
    const code = item.lead.roCode?.toString().toLowerCase() || "";
    const searchTerm = search.toLowerCase();
    return name.includes(searchTerm) || code.includes(searchTerm);
  });

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-4 md:p-8 font-sans">
      <div className="max-w-[1400px] mx-auto">
        
        {/* HEADER SECTION */}
        <div className="mb-8 border-b-2 border-[#D4AF37] pb-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="text-3xl font-black text-gray-800 uppercase italic">
              Active <span className="text-[#D4AF37]">Follow-Ups</span>
            </h2>
            <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">
              Executive Callback Scheduler
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search by Lead Name or RO Code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-[#D4AF37] outline-none text-sm font-medium bg-white shadow-sm transition-all"
            />
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="overflow-x-auto rounded-xl shadow-xl border border-[#D4AF37]/20 bg-white">
          {loading ? (
            <div className="p-10 text-center font-bold text-[#D4AF37] tracking-widest animate-pulse">
              LOADING SCHEDULE...
            </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-max">
              <thead>
                <tr className="bg-black text-[#D4AF37]">
                  <th className="p-4 uppercase text-[10px] font-black tracking-widest">Target Date</th>
                  <th className="p-4 uppercase text-[10px] font-black tracking-widest">Lead Name</th>
                  <th className="p-4 uppercase text-[10px] font-black tracking-widest">Contact</th>
                  <th className="p-4 uppercase text-[10px] font-black tracking-widest">Remarks</th>
                  <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Status</th>
                  <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredFollowUps.map((item) => {
                  const isPastDue = new Date(item.followUpDate) < new Date() && item.status === 'Pending';
                  
                  return (
                    <tr key={item._id} className="bg-white hover:bg-[#FDFBF5] transition-colors">
                      <td className="p-4 text-xs font-bold text-gray-800">
                        {format(new Date(item.followUpDate), "dd MMM yyyy, hh:mm a")}
                        {isPastDue && (
                          <span className="ml-2 bg-red-100 text-red-600 text-[8px] font-black px-2 py-0.5 rounded-full uppercase">Overdue</span>
                        )}
                      </td>
                      <td className="p-4 text-xs font-black text-gray-800 uppercase">
                        {item.lead?.name || "Unknown Lead"}
                        <span className="block text-[9px] text-[#D4AF37] mt-0.5">{item.lead?.roCode}</span>
                      </td>
                      <td className="p-4 text-xs font-mono text-gray-600">
                        <a href={`tel:${item.lead?.contact}`} className="text-blue-600 hover:underline flex items-center gap-1">
                          📞 {item.lead?.contact}
                        </a>
                      </td>
                      <td className="p-4 text-xs text-gray-600 font-medium max-w-xs">
                        {item.remarks}
                      </td>
                      <td className="p-4 text-center">
                        <span className={`px-3 py-1 rounded border text-[9px] font-black uppercase tracking-widest ${
                          item.status === 'Completed' ? 'bg-green-50 border-green-200 text-green-600' :
                          item.status === 'Pending' ? 'bg-orange-50 border-orange-200 text-orange-600' :
                          'bg-red-50 border-red-200 text-red-600'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        {item.status === 'Pending' && (
                          <button
                            onClick={() => handleStatusUpdate(item._id, 'Completed')}
                            className="bg-black text-[#D4AF37] hover:bg-gray-900 px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all shadow-md active:scale-95"
                          >
                            Mark Done
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
          
          {!loading && filteredFollowUps.length === 0 && (
            <div className="p-10 text-center text-gray-400 italic text-sm font-medium">
              Your schedule is clear. No active follow-ups.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FollowUpPage;