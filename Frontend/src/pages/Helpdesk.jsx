import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { FaTicketAlt, FaPaperPlane, FaSpinner, FaShieldAlt } from "react-icons/fa";

const RaiseTicket = () => {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");
  const handleRaiseTicket = async (e) => {
    e.preventDefault();

    if (!subject.trim() || !message.trim()) {
      return toast.error("Please fill all fields before submitting.");
    }

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/employees/raise",
        { subject, message },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success(res.data.msg || "Ticket raised successfully!");
      setSubject("");
      setMessage("");

    } catch (err) {
      console.error("Raise Ticket Error:", err);
      toast.error(err.response?.data?.msg || "Failed to raise ticket.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] p-4 sm:p-6 lg:p-10 font-sans">
      <div className="max-w-5xl mx-auto mb-6 sm:mb-12 border-b border-[#D4AF37]/20 pb-4 sm:pb-6 flex flex-col sm:flex-row justify-between items-center sm:items-end gap-2">
        <div className="text-center sm:text-left">
          <h2 className="text-2xl sm:text-4xl font-black italic tracking-tight text-[#333333] uppercase">
            Helpdesk <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] to-[#D4AF37]">Support</span>
          </h2>
          <p className="text-[9px] sm:text-[10px] font-black text-[#B8860B] uppercase tracking-[0.3em] mt-1">
            Official Concierge Service
          </p>
        </div>
        <div className="flex items-center gap-2 text-[#D4AF37] opacity-60">
          <FaShieldAlt size={14} />
          <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-widest">Secure</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10">
        <div className="md:col-span-7">
          <div className="bg-[#FFFFFF] rounded-[1.5rem] sm:rounded-[2.5rem] p-5 sm:p-10 shadow-sm border border-white/50 relative overflow-hidden">
            <h3 className="text-xs sm:text-sm font-black text-[#333333] uppercase mb-6 sm:mb-8 flex items-center gap-3">
              <div className="p-2 bg-[#FDFBF5] rounded-lg border border-[#D4AF37]/20">
                <FaTicketAlt className="text-[#D4AF37]" />
              </div>
              New Ticket
            </h3>

            <form onSubmit={handleRaiseTicket} className="space-y-4 sm:space-y-6">
              <div>
                <label className="text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-1.5 block">
                  Subject / Issue Category
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Salary Query"
                  className="w-full bg-[#F9F9F9] border-2 border-[#EEEEEE] focus:border-[#D4AF37]/40 p-3 sm:p-4 rounded-xl text-xs sm:text-sm font-bold text-[#333333] outline-none transition-all"
                />
              </div>

              <div>
                <label className="text-[9px] sm:text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-1.5 block">
                  Detailed Clarification
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Explain your concern..."
                  className="w-full bg-[#F9F9F9] border-2 border-[#EEEEEE] focus:border-[#D4AF37]/40 p-3 sm:p-4 rounded-xl text-xs sm:text-sm font-medium text-[#444444] outline-none transition-all resize-none"
                />
              </div>

              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-10 py-3 rounded-xl bg-gradient-to-r from-[#1a1a1a] to-[#333333] hover:from-[#B8860B] hover:to-[#D4AF37] text-white transition-all duration-300 shadow-lg active:scale-95 disabled:opacity-70 flex items-center gap-3"
                >
                  {loading ? (
                    <FaSpinner className="animate-spin" size={16} />
                  ) : (
                    <>
                      <FaPaperPlane size={12} />
                      <span className="text-[10px] font-black uppercase tracking-[0.2em]">SEND</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="bg-gradient-to-br from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] rounded-[1.5rem] sm:rounded-[2.5rem] p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
            <h4 className="text-xl font-black uppercase italic mb-4 sm:mb-6 text-[#D4AF37]">
              Priority <span className="text-white">Assistance</span>
            </h4>
            <div className="space-y-4 sm:space-y-6">
              {[
                { id: "01", title: "Registration", desc: "Ticket is logged." },
                { id: "02", title: "Verification", desc: "HR verifies query." },
                { id: "03", title: "Resolution", desc: "Solution delivered." }
              ].map((step) => (
                <div key={step.id} className="flex items-start gap-4">
                  <div className="w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br from-[#B8860B] to-[#D4AF37] flex items-center justify-center text-black font-black text-[10px]">
                    {step.id}
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-[#D4AF37]">{step.title}</p>
                    <p className="text-[9px] text-gray-400 uppercase mt-0.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RaiseTicket;