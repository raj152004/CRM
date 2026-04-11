import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { FaHeadset, FaTicketAlt, FaCommentDots, FaSpinner } from "react-icons/fa";

const Helpdesk = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    subject: "",
    priority: "medium",
    description: ""
  });

  const token = localStorage.getItem("token");

  // --- 1. FETCH LIVE TICKETS ---
  const fetchTickets = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/tickets/my-tickets", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTickets(res.data);
    } catch (err) {
      console.error("Failed to fetch tickets", err);
      // Agar backend connect na ho, tab tak empty dikhega
      setTickets([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // --- 2. HANDLE FORM INPUTS ---
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // --- 3. RAISE TICKET (SUBMIT) ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.subject.trim() || !formData.description.trim()) {
      return toast.error("Please fill in both Subject and Details.");
    }

    try {
      setSubmitting(true);
      await axios.post("http://localhost:5000/api/tickets/create", formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success("Support ticket raised successfully!");
      
      // Form reset
      setFormData({ subject: "", priority: "medium", description: "" });
      
      // Refresh ticket list
      fetchTickets();
    } catch (err) {
      toast.error(err.response?.data?.msg || "Failed to submit ticket. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center font-black text-[#D4AF37] animate-pulse text-xs uppercase tracking-widest">Loading Helpdesk...</div>;
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans">
      {/* HEADER */}
      <div className="mb-8 border-b border-[#D4AF37]/30 pb-4">
        <h2 className="text-2xl font-black italic tracking-tight text-gray-800 uppercase">
          Support <span className="text-[#D4AF37]">Helpdesk</span>
        </h2>
        <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">Raise & Track Tickets</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
        
        {/* NEW TICKET FORM */}
        <div className="lg:col-span-5 bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 h-fit">
          <h3 className="text-xs font-black uppercase text-gray-400 flex items-center gap-2 mb-6">
            <FaHeadset className="text-[#D4AF37]" /> Create Ticket
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Subject</label>
              <input 
                type="text" 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Brief issue title..." 
                /* Added text-[16px] sm:text-xs to prevent mobile auto-zoom */
                className="w-full bg-[#F5F5F5] border-none rounded-xl px-4 py-3 text-[16px] sm:text-xs font-bold text-gray-800 outline-none focus:ring-2 focus:ring-[#D4AF37]/30 mt-1 transition-all" 
              />
            </div>
            
          
            <div>
              <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Comments / Details</label>
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your issue..." 
                rows="3" 
                /* Added text-[16px] sm:text-xs to prevent mobile auto-zoom */
                className="w-full bg-[#F5F5F5] border-none rounded-xl px-4 py-3 text-[16px] sm:text-xs font-bold text-gray-800 outline-none focus:ring-2 focus:ring-[#D4AF37]/30 mt-1 resize-none transition-all"
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={submitting}
              className="w-full bg-black text-[#D4AF37] py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-900 transition-all shadow-lg active:scale-95 mt-2 flex justify-center items-center gap-2 disabled:opacity-70"
            >
              {submitting ? <><FaSpinner className="animate-spin" /> Submitting...</> : "Submit Ticket"}
            </button>
          </form>
        </div>

        {/* TICKET HISTORY */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
          <h3 className="text-xs font-black uppercase text-gray-400 flex items-center gap-2 mb-6">
            <FaTicketAlt className="text-[#D4AF37]" /> Active Tickets
          </h3>
          
          <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scrollbar pr-2">
            {tickets.length > 0 ? (
              tickets.map(ticket => (
                <div key={ticket._id || ticket.id} className="p-4 bg-gray-50 rounded-2xl border-l-4 border-black hover:bg-gray-100 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-2 sm:gap-0">
                    <div>
                      <span className="text-[9px] font-black text-[#D4AF37] uppercase tracking-widest">
                        {ticket.ticketId || ticket._id?.slice(-6).toUpperCase() || "TKT"}
                      </span>
                      <h4 className="text-sm font-bold text-gray-800 mt-1">{ticket.subject}</h4>
                    </div>
                    <span className={`text-[8px] font-black px-2.5 py-1 rounded uppercase self-start ${
                      ticket.status?.toLowerCase() === 'open' || ticket.status?.toLowerCase() === 'pending' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                    }`}>
                      {ticket.status || "Pending"}
                    </span>
                  </div>
                  
                  {ticket.description && (
                    <p className="text-xs text-gray-500 italic mb-3 line-clamp-2">"{ticket.description}"</p>
                  )}

                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-200/50">
                    <span className="text-[9px] font-black text-gray-400 flex items-center gap-1 uppercase">
                      <FaCommentDots /> Priority: <span className={ticket.priority === 'high' ? 'text-red-500' : ''}>{ticket.priority}</span>
                    </span>
                    <span className="text-[9px] font-bold text-gray-400 uppercase">
                      {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : ticket.date}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 bg-gray-50/50 rounded-2xl border-2 border-dashed border-gray-200">
                <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest">No tickets raised yet</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Helpdesk;