// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { 
//   FaTicketAlt, FaSpinner, FaCheckCircle, 
//   FaTools, FaTimesCircle, FaUserCircle, FaCalendarAlt 
// } from "react-icons/fa";

// const HRHelpdesk = () => {
//   const [tickets, setTickets] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const token = localStorage.getItem("token");

//   const fetchTickets = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get("http://localhost:5000/api/hr/All/Tickets", {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       console.log("HR Raw Data:", res.data);

//       // Data handling for both Array and Object responses
//       const incomingData = Array.isArray(res.data) ? res.data : res.data.tickets || [];
//       setTickets(incomingData);
//     } catch (err) {
//       console.error("HR Fetch Error:", err);
//       toast.error("Failed to load tickets");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTickets();
//   }, []);

//   const updateTicketStatus = async (ticket, newStatus) => {
//     // Robust ID extraction
//     const employeeId = ticket.employee?._id || ticket.user?._id || ticket.employee || ticket.user;
//     const ticketId = ticket._id;

//     if (!employeeId) return toast.error("Critical: Employee ID missing!");

//     try {
//       // Optimistic Update
//       setTickets(prev => prev.map(t => t._id === ticketId ? { ...t, status: newStatus } : t));

//       await axios.put(
//         `http://localhost:5000/api/hr/employees/${employeeId}/tickets/${ticketId}`,
//         { status: newStatus },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       toast.success(`Status: ${newStatus.toUpperCase()}`);
//     } catch (err) {
//       console.error("Update Error:", err);
//       toast.error("Update Failed");
//       fetchTickets(); 
//     }
//   };

//   const getStatusStyle = (status) => {
//     const s = (status || "pending").toLowerCase();
//     switch(s) {
//       case 'resolved': return "bg-emerald-50 text-emerald-600 border-emerald-200";
//       case 'in-progress': return "bg-blue-50 text-blue-600 border-blue-200";
//       case 'closed': return "bg-slate-100 text-slate-500 border-slate-200";
//       default: return "bg-amber-50 text-amber-600 border-amber-200";
//     }
//   };

//   if (loading) return (
//     <div className="flex flex-col justify-center items-center h-screen bg-[#F8F9FA]">
//       <FaSpinner className="animate-spin text-[#D4AF37]" size={40} />
//       <span className="mt-4 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 italic">Syncing Terminal...</span>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-[#F8F9FA] p-4 md:p-10 font-sans text-gray-800 text-left">
//       <div className="max-w-6xl mx-auto">
        
//         {/* HEADER SECTION */}
//         <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 border-b border-[#D4AF37]/20 pb-8">
//           <div className="text-left w-full">
//             <h2 className="text-3xl font-black italic tracking-tighter uppercase leading-none">
//               Support <span className="text-[#D4AF37]">Queue</span>
//             </h2>
//             <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em] mt-2 text-left">Internal Service Hub</p>
//           </div>
//           <div className="flex gap-4 w-full md:w-auto justify-start md:justify-end">
//              <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-gray-100 text-center min-w-[100px]">
//                 <span className="text-[8px] font-black text-gray-400 uppercase block mb-1">Received</span>
//                 <span className="text-xl font-black text-[#D4AF37]">{tickets.length}</span>
//              </div>
//              <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-gray-100 text-center min-w-[100px]">
//                 <span className="text-[8px] font-black text-gray-400 uppercase block mb-1">Open</span>
//                 <span className="text-xl font-black text-rose-500">{tickets.filter(t => (t.status||'').toLowerCase() === 'pending').length}</span>
//              </div>
//           </div>
//         </div>

//         {/* TICKET CARDS */}
//         <div className="grid grid-cols-1 gap-6">
//           {tickets.length > 0 ? (
//             tickets.map((ticket) => {
//               // 1. DATA MAPPING FIX (Fallback Keys)
//               const senderName = ticket.employee?.name || ticket.user?.name || ticket.name || "Anonymous Staff";
//               const ticketSubject = ticket.Subject || ticket.title || ticket.category || "General Support";
//               const ticketMessage = ticket.Message || ticket.content || ticket.description || ticket.detail || "No description provided.";

//               return (
//                 <div key={ticket._id} className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-transparent hover:border-[#D4AF37]/30 transition-all duration-500 flex flex-col lg:flex-row gap-8 group relative overflow-hidden text-left">
                  
//                   {/* DATA SECTION */}
//                   <div className="flex-1 w-full text-left">
//                     <div className="flex flex-wrap items-center gap-3 mb-4">
//                       <div className={`px-4 py-1 rounded-full text-[9px] font-black uppercase border tracking-widest ${getStatusStyle(ticket.status)}`}>
//                         ● {ticket.status || "Pending"}
//                       </div>
//                       <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest flex items-center gap-1.5">
//                          <FaCalendarAlt className="text-[#D4AF37]/40" size={10} /> {new Date(ticket.createdAt).toLocaleDateString()}
//                       </span>
//                     </div>

//                     <h3 className="text-xl font-black text-gray-800 uppercase italic tracking-tight mb-3 group-hover:text-[#B8860B] transition-colors leading-tight text-left">
//                       {ticketSubject}
//                     </h3>
                    
//                     <div className="bg-[#F9F9F9] p-4 rounded-2xl border border-gray-100 mb-6 italic text-gray-600 text-sm leading-relaxed border-l-4 border-l-[#D4AF37]/30 text-left">
//                       "{ticketMessage}"
//                     </div>
                    
//                     <div className="flex items-center gap-3 justify-start">
//                       <FaUserCircle className="text-gray-200" size={24} />
//                       <div className="text-left">
//                         <p className="text-[8px] font-black text-gray-400 uppercase leading-none text-left">Raised By</p>
//                         <p className="text-xs font-black text-gray-700 uppercase tracking-wide text-left">{senderName}</p>
//                       </div>
//                     </div>
//                   </div>

//                   {/* ACTION BUTTONS */}
//                   <div className="grid grid-cols-2 lg:flex lg:flex-col gap-2.5 shrink-0 w-full lg:w-44 border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-8">
//                     <p className="col-span-2 lg:block text-[9px] font-black text-gray-300 uppercase tracking-[0.2em] mb-1 text-left lg:text-left pl-1">Modify Status</p>
                    
//                     <button 
//                       onClick={() => updateTicketStatus(ticket, "in-progress")}
//                       disabled={ticket.status === "in-progress"}
//                       className="flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-[9px] font-black uppercase tracking-widest bg-blue-50 text-blue-600 border border-blue-100 hover:bg-blue-600 hover:text-white transition-all disabled:opacity-30 active:scale-95"
//                     >
//                       <FaTools size={10}/> Working
//                     </button>
                    
//                     <button 
//                       onClick={() => updateTicketStatus(ticket, "resolved")}
//                       disabled={ticket.status === "resolved"}
//                       className="flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-[9px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100 hover:bg-emerald-600 hover:text-white transition-all disabled:opacity-30 active:scale-95"
//                     >
//                       <FaCheckCircle size={10}/> Resolve
//                     </button>
                    
//                     <button 
//                       onClick={() => updateTicketStatus(ticket, "closed")}
//                       disabled={ticket.status === "closed"}
//                       className="col-span-2 lg:col-span-1 flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-[9px] font-black uppercase tracking-widest bg-gray-50 text-gray-500 border border-gray-200 hover:bg-gray-800 hover:text-white transition-all disabled:opacity-30 active:scale-95"
//                     >
//                       <FaTimesCircle size={10}/> Close
//                     </button>
//                   </div>

//                 </div>
//               );
//             })
//           ) : (
//             <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-gray-100 flex flex-col items-center">
//               <FaTicketAlt className="text-gray-200 mb-4" size={40} />
//               <h3 className="text-gray-300 font-black uppercase text-xs tracking-[0.4em]">Queue Empty</h3>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HRHelpdesk;
import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { 
  FaTicketAlt, FaSpinner, FaCheckCircle, 
  FaTools, FaTimesCircle, FaUserCircle, FaCalendarAlt 
} from "react-icons/fa";

const HRHelpdesk = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  // ✅ STEP 2: FETCH & FLATTEN LOGIC (Nested data ko list mein badalna)
  const fetchTickets = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/hr/All/Tickets", {
        headers: { Authorization: `Bearer ${token}` },
      });

      let allTickets = [];
      
      // Backend se Employees ka array aa raha hai, unke andar se tickets nikaal rahe hain
      if (Array.isArray(res.data)) {
        res.data.forEach(emp => {
          if (emp.tickets && Array.isArray(emp.tickets)) {
            emp.tickets.forEach(t => {
              allTickets.push({
                ...t,
                senderName: emp.name, // Employee ka naam card par dikhane ke liye
                senderId: emp._id     // Status update ke liye zaroori hai
              });
            });
          }
        });
      }

      // Latest tickets sabse upar
      allTickets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setTickets(allTickets);
    } catch (err) {
      console.error("HR Fetch Error:", err);
      toast.error("Failed to load tickets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // ✅ UPDATE STATUS LOGIC
  const updateTicketStatus = async (ticket, newStatus) => {
    const employeeId = ticket.senderId; // Humne fetchTickets mein isse extract kiya hai
    const ticketId = ticket._id;

    if (!employeeId) return toast.error("Employee ID not found");

    try {
      // Optimistic Update UI par
      setTickets(prev => prev.map(t => t._id === ticketId ? { ...t, status: newStatus } : t));

      await axios.put(
        `http://localhost:5000/api/hr/employees/${employeeId}/tickets/${ticketId}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success(`Ticket set to ${newStatus}`);
    } catch (err) {
      console.error("Update Error:", err);
      toast.error("Status update failed");
      fetchTickets(); 
    }
  };

  const getStatusStyle = (status) => {
    const s = (status || "open").toLowerCase();
    switch(s) {
      case 'resolved': return "bg-emerald-50 text-emerald-600 border-emerald-200";
      case 'in-progress': return "bg-blue-50 text-blue-600 border-blue-200";
      case 'closed': return "bg-slate-100 text-slate-500 border-slate-200";
      default: return "bg-amber-50 text-amber-600 border-amber-200";
    }
  };

  if (loading) return (
    <div className="flex flex-col justify-center items-center h-screen bg-[#F8F9FA]">
      <FaSpinner className="animate-spin text-[#D4AF37]" size={40} />
      <span className="mt-4 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 italic">Processing Queue...</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] p-4 md:p-10 font-sans text-gray-800 text-left">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 border-b border-[#D4AF37]/20 pb-8">
          <div className="text-left w-full">
            <h2 className="text-3xl font-black italic tracking-tighter uppercase leading-none">
              Support <span className="text-[#D4AF37]">Queue</span>
            </h2>
            <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em] mt-2">Internal Service Hub</p>
          </div>
          <div className="flex gap-4 w-full md:w-auto justify-start md:justify-end">
             <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-gray-100 text-center min-w-[100px]">
                <span className="text-[8px] font-black text-gray-400 uppercase block mb-1">Total Logs</span>
                <span className="text-xl font-black text-[#D4AF37]">{tickets.length}</span>
             </div>
          </div>
        </div>

        {/* ✅ STEP 3: DATA RENDERING (Correct Keys mapping) */}
        <div className="grid grid-cols-1 gap-6">
          {tickets.length > 0 ? (
            tickets.map((ticket) => {
              // Yahan keys wo hain jo Employee ne RaiseTicket se bheji thin
              const ticketSubject = ticket.subject || ticket.Subject || "Service Request";
              const ticketMessage = ticket.message || ticket.Message || ticket.content || "Details not provided";

              return (
                <div key={ticket._id} className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-transparent hover:border-[#D4AF37]/30 transition-all duration-500 flex flex-col lg:flex-row gap-8 group relative overflow-hidden">
                  
                  <div className="flex-1 w-full text-left">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <div className={`px-4 py-1 rounded-full text-[9px] font-black uppercase border tracking-widest ${getStatusStyle(ticket.status)}`}>
                        ● {ticket.status || "Open"}
                      </div>
                      <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest flex items-center gap-1.5">
                         <FaCalendarAlt className="text-[#D4AF37]/40" size={10} /> {new Date(ticket.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <h3 className="text-xl font-black text-gray-800 uppercase italic tracking-tight mb-3 group-hover:text-[#B8860B] transition-colors leading-tight">
                      {ticketSubject}
                    </h3>
                    
                    <div className="bg-[#F9F9F9] p-4 rounded-2xl border border-gray-100 mb-6 italic text-gray-600 text-sm leading-relaxed border-l-4 border-l-[#D4AF37]/30">
                      "{ticketMessage}"
                    </div>
                    
                    <div className="flex items-center gap-3 justify-start">
                      <FaUserCircle className="text-gray-200" size={24} />
                      <div className="text-left">
                        <p className="text-[8px] font-black text-gray-400 uppercase leading-none">Raised By</p>
                        <p className="text-xs font-black text-gray-700 uppercase tracking-wide">{ticket.senderName}</p>
                      </div>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="grid grid-cols-2 lg:flex lg:flex-col gap-2.5 shrink-0 w-full lg:w-44 border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-8">
                    <p className="col-span-2 text-[9px] font-black text-gray-300 uppercase tracking-[0.2em] mb-1 pl-1">Modify Status</p>
                    
                    <button 
                      onClick={() => updateTicketStatus(ticket, "in-progress")}
                      disabled={ticket.status === "in-progress"}
                      className="flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-[9px] font-black uppercase bg-blue-50 text-blue-600 border border-blue-100 hover:bg-blue-600 hover:text-white transition-all disabled:opacity-30"
                    >
                      <FaTools size={10}/> Working
                    </button>
                    
                    <button 
                      onClick={() => updateTicketStatus(ticket, "resolved")}
                      disabled={ticket.status === "resolved"}
                      className="flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-[9px] font-black uppercase bg-emerald-50 text-emerald-600 border border-emerald-100 hover:bg-emerald-600 hover:text-white transition-all disabled:opacity-30"
                    >
                      <FaCheckCircle size={10}/> Resolve
                    </button>
                    
                    <button 
                      onClick={() => updateTicketStatus(ticket, "closed")}
                      disabled={ticket.status === "closed"}
                      className="col-span-2 lg:col-span-1 flex items-center justify-center gap-2 py-3 px-2 rounded-xl text-[9px] font-black uppercase bg-gray-50 text-gray-500 border border-gray-200 hover:bg-gray-800 hover:text-white transition-all disabled:opacity-30"
                    >
                      <FaTimesCircle size={10}/> Close
                    </button>
                  </div>

                </div>
              );
            })
          ) : (
            <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-gray-100 flex flex-col items-center">
              <FaTicketAlt className="text-gray-200 mb-4" size={40} />
              <h3 className="text-gray-300 font-black uppercase text-xs tracking-[0.4em]">Queue Empty</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HRHelpdesk;