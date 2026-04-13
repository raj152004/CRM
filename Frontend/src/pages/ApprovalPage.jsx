// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { FaCheck, FaTimes, FaExclamationCircle, FaCalendarAlt, FaUser, FaHistory, FaCheckCircle, FaTimesCircle, FaClock } from "react-icons/fa";

// const ApprovalPage = () => {
//   const [requests, setRequests] = useState([]);
//   const [history, setHistory] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [processing, setProcessing] = useState(false);
//   const [confirmModal, setConfirmModal] = useState({ show: false, id: null, type: "", name: "" })
//   const token = localStorage.getItem("token");
//   const isWithin24Hours = (dateString) => {
//     if (!dateString) return true;

//     let logDate;
//     if (dateString.includes('/')) {
//       const [day, month, year] = dateString.split('/');
//       logDate = new Date(`${year}-${month}-${day}`);
//     } else {
//       logDate = new Date(dateString);
//     }

//     if (isNaN(logDate.getTime())) return true;

//     const now = new Date();
//     const timeDifference = now - logDate;
//     const hoursDifference = timeDifference / (1000 * 60 * 60);

//     return hoursDifference <= 24;
//   };

//   const fetchRequests = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get("http://localhost:5000/api/attendance/approvals", {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       const allData = res.data;
//       setRequests(allData.filter(r => r.status === "pending"));

//       const processedData = allData.filter(r => r.status !== "pending");
//       setHistory(processedData.filter(r => isWithin24Hours(r.updatedAt || r.date)));

//     } catch (err) {

//       setRequests([
//         { _id: "1", employeeName: "John Doe", type: "Leave", reason: "Family Emergency", date: "12/04/2026", status: "pending" },
//         { _id: "2", employeeName: "Alice Smith", type: "Half Day", reason: "Personal Work", date: "13/04/2026", status: "pending" },
//         { _id: "3", employeeName: "Rahul Sharma", type: "Late Entry", reason: "Stuck in traffic on highway", date: "10/04/2026", time: "10:45 AM", status: "pending" }
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { fetchRequests(); }, []);

//   const triggerConfirmation = (id, type, name) => {
//     setConfirmModal({ show: true, id, type, name });
//   };

//   const handleAction = async () => {
//     const { id, type } = confirmModal;
//     setProcessing(true);
//     try {
//       const finalStatus = type === "approve" ? "approved" : "rejected";

//       await axios.put(`http://localhost:5000/api/attendance/approve/${id}`,
//         { status: finalStatus },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       const processedItem = requests.find(r => r._id === id);
//       if (processedItem) {

//         const newItem = { ...processedItem, status: finalStatus, date: new Date().toLocaleDateString('en-GB') };
//         setHistory([newItem, ...history]);
//         setRequests(requests.filter(r => r._id !== id));
//       }

//       toast.success(`Request ${type === "approve" ? "Approved" : "Rejected"}!`);
//       setConfirmModal({ show: false, id: null, type: "", name: "" });
//     } catch (err) {
//       const processedItem = requests.find(r => r._id === id);
//       const newItem = { ...processedItem, status: type === "approve" ? "approved" : "rejected", date: new Date().toLocaleDateString('en-GB') };
//       setHistory([newItem, ...history]);
//       setRequests(requests.filter(r => r._id !== id));
//       toast.success("Action logged in local session");
//       setConfirmModal({ show: false, id: null, type: "", name: "" });
//     } finally {
//       setProcessing(false);
//     }
//   };

//   const getTypeBadgeStyles = (type) => {
//     const t = type?.toLowerCase();
//     if (t === 'leave') return 'bg-purple-50 text-purple-600 border-purple-100';
//     if (t === 'half day') return 'bg-orange-50 text-orange-600 border-orange-100';
//     if (t === 'late entry') return 'bg-red-50 text-red-600 border-red-100';
//     return 'bg-gray-50 text-gray-500 border-gray-100';
//   };

//   if (loading) return <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center font-black text-[#D4AF37] animate-pulse text-xs uppercase tracking-widest">Accessing Secure Terminal...</div>;

//   return (
//     <div className="min-h-screen bg-[#F5F5F5] p-4 sm:p-8 font-sans relative pb-20">

//       {/* MODAL */}
//       {confirmModal.show && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
//           <div className="bg-white rounded-2xl p-6 w-full max-w-[320px] shadow-2xl border-t-4 border-[#D4AF37] animate-in zoom-in duration-200">
//             <FaExclamationCircle className="mx-auto text-[#D4AF37] mb-3" size={30} />
//             <h3 className="text-sm font-black text-center text-gray-800 uppercase">Confirm Decision</h3>
//             <p className="text-[11px] text-center text-gray-500 mt-2 leading-relaxed">
//               Authorize <span className={confirmModal.type === 'approve' ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>{confirmModal.type}</span> for {confirmModal.name}?
//             </p>
//             <div className="flex gap-2 mt-6">
//               <button onClick={() => setConfirmModal({ show: false })} className="flex-1 py-2.5 rounded-lg font-black uppercase text-[9px] bg-gray-100 text-gray-400">Cancel</button>
//               <button onClick={handleAction} disabled={processing} className={`flex-1 py-2.5 rounded-lg font-black uppercase text-[9px] text-white ${confirmModal.type === 'approve' ? 'bg-black' : 'bg-red-600'}`}>
//                 {processing ? "..." : "Confirm"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="mb-8 border-b border-[#D4AF37]/30 pb-4 flex justify-between items-end">
//         <div>
//           <h2 className="text-2xl font-black italic tracking-tight text-gray-800 uppercase">
//             Approval <span className="text-[#D4AF37]">Center</span>
//           </h2>
//           <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">Awaiting Authorization</p>
//         </div>
//         <div className="bg-white px-3 py-1 rounded-full border border-[#D4AF37]/20 text-[9px] font-black text-[#D4AF37] uppercase">
//           {requests.length} Pending
//         </div>
//       </div>

//       <div className="grid grid-cols-1 gap-4 max-w-4xl mb-16">
//         {requests.length > 0 ? (
//           requests.map((req) => (
//             <div key={req._id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 border-l-8 border-[#D4AF37]">
//               <div className="flex-1 w-full">
//                 <div className="flex items-center gap-2 mb-1">
//                   <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-[#D4AF37] border border-gray-100 font-black text-xs">{req.employeeName.charAt(0)}</div>
//                   <h4 className="font-bold text-sm text-gray-800 uppercase">{req.employeeName}</h4>
//                   <span className={`text-[8px] font-black px-2 py-0.5 rounded-md border uppercase ${getTypeBadgeStyles(req.type)}`}>
//                     {req.type}
//                   </span>
//                 </div>
//                 <p className="text-[11px] text-gray-500 italic mb-1 pl-10">"{req.reason}"</p>
//                 <div className="flex items-center gap-3 pl-10">
//                   <p className="text-[9px] font-bold text-[#D4AF37] uppercase tracking-widest flex items-center gap-1">
//                     <FaCalendarAlt /> {req.date}
//                   </p>
//                   {req.time && (
//                     <p className="text-[9px] font-bold text-red-500 uppercase tracking-widest flex items-center gap-1">
//                       <FaClock /> {req.time}
//                     </p>
//                   )}
//                 </div>
//               </div>
//               <div className="flex gap-2 w-full sm:w-auto mt-3 sm:mt-0">
//                 <button onClick={() => triggerConfirmation(req._id, "reject", req.employeeName)} className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-red-50 text-red-600 text-[9px] font-black uppercase border border-red-100 active:scale-95 transition-all">Reject</button>
//                 <button onClick={() => triggerConfirmation(req._id, "approve", req.employeeName)} className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-black text-[#D4AF37] text-[9px] font-black uppercase shadow-lg active:scale-95 transition-all">Approve</button>
//               </div>
//             </div>
//           ))
//         ) : (
//           <div className="text-center py-10 bg-white/50 rounded-3xl border-2 border-dashed border-gray-200">
//             <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest">Queue Empty</p>
//           </div>
//         )}
//       </div>

//       <div className="max-w-4xl">
//         <div className="flex items-center gap-3 mb-6">
//           <FaHistory className="text-gray-400" size={14} />
//           <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Authorization History <span className="text-[9px] lowercase text-gray-300 ml-1">(Last 24h)</span></h3>
//           <div className="h-[1px] flex-1 bg-gray-200"></div>
//         </div>

//         <div className="space-y-3">
//           {history.length > 0 ? (
//             history.map((log) => (
//               <div key={log._id} className="bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-gray-100 flex items-center justify-between group hover:bg-white transition-all shadow-sm">
//                 <div className="flex items-center gap-4">
//                   <div className={`p-2 rounded-lg ${log.status === 'approved' ? 'bg-green-50 text-green-500' : 'bg-red-50 text-red-500'}`}>
//                     {log.status === 'approved' ? <FaCheckCircle size={14} /> : <FaTimesCircle size={14} />}
//                   </div>
//                   <div>
//                     <p className="text-xs font-black text-gray-700 uppercase tracking-tight">{log.employeeName}</p>
//                     <p className="text-[9px] font-bold text-gray-400 uppercase">{log.type} • {log.date} {log.time ? `• ${log.time}` : ''}</p>
//                   </div>
//                 </div>
//                 <div className="text-right">
//                   <span className={`text-[8px] font-black uppercase px-2 py-1 rounded-md border ${log.status === 'approved' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'
//                     }`}>
//                     {log.status}
//                   </span>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p className="text-center text-[10px] font-bold text-gray-300 uppercase tracking-widest py-4">No recent activity</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ApprovalPage;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { FaCheck, FaTimes, FaExclamationCircle, FaCalendarAlt, FaUser, FaHistory, FaCheckCircle, FaTimesCircle, FaClock } from "react-icons/fa";

const ApprovalPage = () => {
  const [requests, setRequests] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  // Naya field 'reqType' add kiya hai taaki action lete waqt pata chale API kaunsi hit karni hai
  const [confirmModal, setConfirmModal] = useState({ show: false, id: null, actionType: "", name: "", reqType: "" });
  
  const token = localStorage.getItem("token");

  const isWithin24Hours = (dateString) => {
    if (!dateString) return true;

    let logDate;
    if (dateString.includes('/')) {
      const [day, month, year] = dateString.split('/');
      logDate = new Date(`${year}-${month}-${day}`);
    } else {
      logDate = new Date(dateString);
    }

    if (isNaN(logDate.getTime())) return true;

    const now = new Date();
    const timeDifference = now - logDate;
    const hoursDifference = timeDifference / (1000 * 60 * 60);

    return hoursDifference <= 24;
  };

  // --- 1. LIVE FETCH REQUESTS ---
  const fetchRequests = async () => {
    if (!token) return;
    try {
      setLoading(true);
      // Backend se aane wali HR Requests API
      // Agar naye wale se na aaye, toh isko use karna:
const res = await axios.get("http://localhost:5000/api/hr/requests", {
  headers: { Authorization: `Bearer ${token}` }
});

      const allData = res.data || [];
      // Assuming status can be 'pending', 'approved', 'rejected'
      setRequests(allData.filter(r => (r.status || r.lateStatus || r.leaveStatus) === "pending"));

      const processedData = allData.filter(r => (r.status || r.lateStatus || r.leaveStatus) !== "pending");
      setHistory(processedData.filter(r => isWithin24Hours(r.updatedAt || r.date || r.createdAt)));

    } catch (err) {
      console.error("Fetch Error:", err);
      setRequests([]); // Error aane par empty array set hoga, dummy data nahi
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRequests(); }, [token]);

  const triggerConfirmation = (id, actionType, name, reqType) => {
    setConfirmModal({ show: true, id, actionType, name, reqType });
  };

  // --- 2. DYNAMIC ACTION HANDLER (Live) ---
  const handleAction = async () => {
    const { id, actionType, reqType } = confirmModal;
    setProcessing(true);
    try {
      let endpoint = "";
      let payload = {};

      const isLateRequest = reqType?.toLowerCase().includes("late");

      // API Collection ke hisaab se logic divide kiya hai
      if (isLateRequest) {
        endpoint = `http://localhost:5000/api/hr/late/${id}`;
        payload = { lateStatus: actionType === "approve" ? "approved" : "rejected" };
      } else {
        // Leave aur Half-day ke liye
        endpoint = `http://localhost:5000/api/hr/leave/${id}`;
        payload = { status: actionType === "approve" ? "Approved" : "Rejected" };
      }

      await axios.put(endpoint, payload, { 
        headers: { Authorization: `Bearer ${token}` } 
      });

      // Update Local State for UI
      const processedItem = requests.find(r => r._id === id);
      if (processedItem) {
        const newItem = { 
          ...processedItem, 
          status: actionType === "approve" ? "approved" : "rejected", 
          date: new Date().toLocaleDateString('en-GB') 
        };
        setHistory([newItem, ...history]);
        setRequests(requests.filter(r => r._id !== id));
      }

      toast.success(`Request ${actionType === "approve" ? "Approved" : "Rejected"} successfully!`);
      
    } catch (err) {
      console.error("Action Error:", err);
      toast.error(err.response?.data?.msg || "Action failed! Check connection.");
    } finally {
      setProcessing(false);
      setConfirmModal({ show: false, id: null, actionType: "", name: "", reqType: "" });
    }
  };

  const getTypeBadgeStyles = (type) => {
    const t = type?.toLowerCase();
    if (t?.includes('leave')) return 'bg-purple-50 text-purple-600 border-purple-100';
    if (t?.includes('half day') || t?.includes('halfday')) return 'bg-orange-50 text-orange-600 border-orange-100';
    if (t?.includes('late')) return 'bg-red-50 text-red-600 border-red-100';
    return 'bg-gray-50 text-gray-500 border-gray-100';
  };

  if (loading) return <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center font-black text-[#D4AF37] animate-pulse text-xs uppercase tracking-widest">Accessing Secure Terminal...</div>;

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-4 sm:p-8 font-sans relative pb-20">

      {/* MODAL */}
      {confirmModal.show && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-[320px] shadow-2xl border-t-4 border-[#D4AF37] animate-in zoom-in duration-200">
            <FaExclamationCircle className="mx-auto text-[#D4AF37] mb-3" size={30} />
            <h3 className="text-sm font-black text-center text-gray-800 uppercase">Confirm Decision</h3>
            <p className="text-[11px] text-center text-gray-500 mt-2 leading-relaxed">
              Authorize <span className={confirmModal.actionType === 'approve' ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>{confirmModal.actionType}</span> for {confirmModal.name}?
            </p>
            <div className="flex gap-2 mt-6">
              <button onClick={() => setConfirmModal({ show: false })} className="flex-1 py-2.5 rounded-lg font-black uppercase text-[9px] bg-gray-100 text-gray-400 disabled:opacity-50" disabled={processing}>Cancel</button>
              <button onClick={handleAction} disabled={processing} className={`flex-1 py-2.5 rounded-lg font-black uppercase text-[9px] text-white ${confirmModal.actionType === 'approve' ? 'bg-black' : 'bg-red-600'}`}>
                {processing ? "..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mb-8 border-b border-[#D4AF37]/30 pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-black italic tracking-tight text-gray-800 uppercase">
            Approval <span className="text-[#D4AF37]">Center</span>
          </h2>
          <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">Awaiting Authorization</p>
        </div>
        <div className="bg-white px-3 py-1 rounded-full border border-[#D4AF37]/20 text-[9px] font-black text-[#D4AF37] uppercase">
          {requests.length} Pending
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 max-w-4xl mb-16">
        {requests.length > 0 ? (
          requests.map((req) => (
            <div key={req._id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 border-l-8 border-[#D4AF37]">
              <div className="flex-1 w-full">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-[#D4AF37] border border-gray-100 font-black text-xs">
                    {(req.employeeName || req.name || "U").charAt(0).toUpperCase()}
                  </div>
                  <h4 className="font-bold text-sm text-gray-800 uppercase">{req.employeeName || req.name || "Unknown"}</h4>
                  <span className={`text-[8px] font-black px-2 py-0.5 rounded-md border uppercase ${getTypeBadgeStyles(req.type || req.requestType)}`}>
                    {req.type || req.requestType || "Request"}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 italic mb-1 pl-10">"{req.reason || req.message || "No reason specified"}"</p>
                <div className="flex items-center gap-3 pl-10">
                  <p className="text-[9px] font-bold text-[#D4AF37] uppercase tracking-widest flex items-center gap-1">
                    <FaCalendarAlt /> {req.date || (req.createdAt ? new Date(req.createdAt).toLocaleDateString('en-GB') : "N/A")}
                  </p>
                  {(req.time || req.createdAt) && (
                    <p className="text-[9px] font-bold text-red-500 uppercase tracking-widest flex items-center gap-1">
                      <FaClock /> {req.time || new Date(req.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto mt-3 sm:mt-0">
                {/* Note: Passed req.type below so the modal knows which API to call */}
                <button onClick={() => triggerConfirmation(req._id, "reject", (req.employeeName || req.name), (req.type || req.requestType))} className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-red-50 text-red-600 text-[9px] font-black uppercase border border-red-100 active:scale-95 transition-all">Reject</button>
                <button onClick={() => triggerConfirmation(req._id, "approve", (req.employeeName || req.name), (req.type || req.requestType))} className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-black text-[#D4AF37] text-[9px] font-black uppercase shadow-lg active:scale-95 transition-all">Approve</button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10 bg-white/50 rounded-3xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest">Queue Empty</p>
          </div>
        )}
      </div>

      <div className="max-w-4xl">
        <div className="flex items-center gap-3 mb-6">
          <FaHistory className="text-gray-400" size={14} />
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Authorization History <span className="text-[9px] lowercase text-gray-300 ml-1">(Last 24h)</span></h3>
          <div className="h-[1px] flex-1 bg-gray-200"></div>
        </div>

        <div className="space-y-3">
          {history.length > 0 ? (
            history.map((log) => {
              const currentStatus = (log.status || log.lateStatus || log.leaveStatus || "unknown").toLowerCase();
              return (
                <div key={log._id} className="bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-gray-100 flex items-center justify-between group hover:bg-white transition-all shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${currentStatus === 'approved' ? 'bg-green-50 text-green-500' : 'bg-red-50 text-red-500'}`}>
                      {currentStatus === 'approved' ? <FaCheckCircle size={14} /> : <FaTimesCircle size={14} />}
                    </div>
                    <div>
                      <p className="text-xs font-black text-gray-700 uppercase tracking-tight">{log.employeeName || log.name || "Unknown"}</p>
                      <p className="text-[9px] font-bold text-gray-400 uppercase">
                        {log.type || log.requestType} • {log.date || new Date(log.createdAt || log.updatedAt).toLocaleDateString('en-GB')} 
                        {log.time ? ` • ${log.time}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-[8px] font-black uppercase px-2 py-1 rounded-md border ${
                      currentStatus === 'approved' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'
                    }`}>
                      {currentStatus}
                    </span>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-center text-[10px] font-bold text-gray-300 uppercase tracking-widest py-4">No recent activity</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApprovalPage;