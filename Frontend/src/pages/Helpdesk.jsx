import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { 
  FaTicketAlt, FaPaperPlane, FaSpinner, 
  FaHistory, FaCircle, FaShieldAlt, FaCalendarDay 
} from "react-icons/fa";

const Helpdesk = () => {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [myTickets, setMyTickets] = useState([]);
  const [fetching, setFetching] = useState(true);
  
  const token = localStorage.getItem("token");

  // 1. Fetch Employee's Tickets
  const fetchMyTickets = async () => {
    try {
      setFetching(true);
      // Backend route check karein: /api/employees/tickets ya /api/employees/my-tickets
      const res = await axios.get("http://localhost:5000/api/employees/tickets", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const ticketData = Array.isArray(res.data) ? res.data : res.data.tickets || [];
      setMyTickets(ticketData);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchMyTickets();
  }, []);

  // 2. Submit Ticket Logic
  // const handleRaiseTicket = async (e) => {
  //   e.preventDefault();
  //   if (!subject.trim() || !message.trim()) return toast.error("Please fill all fields.");

  //   try {
  //     setLoading(true);
      
  //     // Payload for better backend compatibility
  //     const payload = { 
  //       subject: subject, 
  //       message: message,
  //       content: message, 
  //       description: message 
  //     };

  //     await axios.post(
  //       "http://localhost:5000/api/employees/raise",
  //       payload,
  //       { headers: { Authorization: `Bearer ${token}` } }
  //     );

  //     toast.success("Ticket Dispatched Successfully");
  //     setSubject("");
  //     setMessage("");
      
  //     // Refresh list after brief delay
  //     setTimeout(() => fetchMyTickets(), 500);
  //   } catch (err) {
  //     toast.error(err.response?.data?.msg || "Dispatch Failed");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleRaiseTicket = async (e) => {
  e.preventDefault();
  if (!subject.trim() || !message.trim()) return toast.error("Please fill all fields.");

  try {
    setLoading(true);
    
    // ✅ FIX: Backend 'content' mang raha hai, toh hum message ko content bana kar bhejenge
    const payload = { 
      subject: subject, // Heading ke liye
      content: message, // 👈 Asli detail yahan jayegi (Postman ke hisaab se)
    };

    await axios.post(
      "http://localhost:5000/api/employees/raise", // 👈 Agar raise wali API kaam nahi kar rahi, toh ye try karo
      payload,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    toast.success("Ticket Submitted!");
    setsubject("");
    setmessage("");
    setTimeout(() => fetchMyTickets(), 500);
  } catch (err) {
    toast.error("Failed to send");
  } finally {
    setLoading(false);
  }
};

  const getStatusBadge = (status) => {
    const s = (status || "pending").toLowerCase();
    const styles = {
      resolved: "bg-emerald-50 text-emerald-600 border-emerald-100",
      "in-progress": "bg-blue-50 text-blue-600 border-blue-100",
      pending: "bg-amber-50 text-amber-600 border-amber-100"
    };
    return styles[s] || styles.pending;
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] p-4 md:p-8 font-sans text-gray-800 text-left">
      <div className="max-w-6xl mx-auto">
        
        {/* TOP HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4 border-b border-[#D4AF37]/10 pb-6 text-left">
          <div className="w-full">
            <h2 className="text-3xl font-black italic tracking-tighter uppercase text-left">
              Helpdesk <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] to-[#D4AF37]">Concierge</span>
            </h2>
            <p className="text-[9px] font-black text-[#D4AF37] uppercase tracking-[0.4em] mt-1 text-left">Employee Support Terminal</p>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto justify-start md:justify-end">
             <div className="bg-white px-5 py-2 rounded-2xl shadow-sm border border-[#D4AF37]/20 flex flex-col items-center">
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest leading-none">Status Records</span>
                <span className="text-lg font-black text-[#B8860B] leading-none mt-1">{myTickets.length}</span>
             </div>
             <FaShieldAlt className="text-[#D4AF37] opacity-40" size={24} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: FORM SECTION */}
          <div className="lg:col-span-5 lg:sticky lg:top-10">
            <div className="bg-white/80 backdrop-blur-md p-8 rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-white">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-gradient-to-br from-[#1a1a1a] to-[#333] rounded-xl flex items-center justify-center text-[#D4AF37] shadow-lg">
                  <FaTicketAlt size={18} />
                </div>
                <div className="text-left">
                   <h3 className="text-xs font-black text-gray-800 uppercase tracking-widest">New Ticket</h3>
                   <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">Submit Your Concern</p>
                </div>
              </div>

              <form onSubmit={handleRaiseTicket} className="space-y-6">
                <div className="space-y-1 text-left">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1 block">Subject</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Salary Query / Asset Request"
                    className="w-full bg-[#F9F9F9] border-2 border-gray-100 focus:border-[#D4AF37]/50 p-3 rounded-2xl text-xs font-bold outline-none transition-all shadow-inner"
                  />
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1 block">Description</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Provide detailed information..."
                    className="w-full bg-[#F9F9F9] border-2 border-gray-100 focus:border-[#D4AF37]/50 p-4 rounded-2xl text-xs font-medium outline-none transition-all resize-none shadow-inner"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-2xl bg-[#1a1a1a] hover:bg-[#D4AF37] text-white transition-all duration-500 shadow-xl shadow-gray-300 flex items-center justify-center gap-3 active:scale-95 group"
                >
                  {loading ? (
                    <FaSpinner className="animate-spin text-[#D4AF37]" />
                  ) : (
                    <>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em]">Transmit Ticket</span>
                      <FaPaperPlane size={12} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT: TRACKING HISTORY */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6 px-2">
              <FaHistory className="text-[#D4AF37]" size={14} />
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Decision Tracking</h3>
              <div className="h-[1px] flex-1 bg-gradient-to-r from-[#D4AF37]/30 to-transparent"></div>
            </div>

            <div className="space-y-4">
              {fetching ? (
                <div className="py-20 text-center flex flex-col items-center gap-3">
                  <FaSpinner className="animate-spin text-[#D4AF37]" size={24} />
                  <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Syncing Records...</span>
                </div>
              ) : myTickets.length > 0 ? (
                myTickets.map((t) => (
                  <div key={t._id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-transparent hover:border-[#D4AF37]/20 flex items-center justify-between transition-all duration-300 hover:shadow-lg group text-left">
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2 mb-1.5 text-left">
                        <FaCircle className={`text-[6px] ${t.status === 'resolved' ? 'text-emerald-500' : 'text-amber-500'}`} />
                        <h4 className="text-xs font-black text-gray-800 uppercase italic leading-none group-hover:text-[#B8860B] transition-colors text-left">
                          {t.subject || t.title || "Support Log"}
                        </h4>
                      </div>
                      <p className="text-[10px] text-gray-400 font-medium line-clamp-1 italic text-left">
                        "{t.message || t.content || t.description || "In processing..."}"
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0 ml-4">
                      <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase border tracking-tighter ${getStatusBadge(t.status)}`}>
                        {t.status || "Pending"}
                      </span>
                      <div className="flex items-center gap-1.5 text-[8px] font-black text-gray-300 uppercase">
                        <FaCalendarDay size={10} className="text-[#D4AF37]/40" />
                        {new Date(t.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white/50 p-20 rounded-[2.5rem] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center opacity-40">
                  <FaTicketAlt size={30} className="mb-4 text-gray-300" />
                  <p className="text-[10px] font-black uppercase tracking-[0.3em]">No Active Logs</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Helpdesk;