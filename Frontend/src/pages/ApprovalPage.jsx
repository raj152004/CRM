import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { 
  FaCheck, FaTimes, FaExclamationCircle, FaCalendarAlt, 
  FaHistory, FaCheckCircle, FaTimesCircle, FaClock, FaSpinner 
} from "react-icons/fa";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const ApprovalPage = () => {
  
const { user } = useContext(AuthContext);
  const [requests, setRequests] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [confirmModal, setConfirmModal] = useState({ 
    show: false, id: null, actionType: "", name: "", reqType: "", employeeId: null 
  });
  

  const token = localStorage.getItem("token");

  // --- 1. HELPERS ---
  const isWithin24Hours = (dateString) => {
    if (!dateString) return true;
    const logDate = new Date(dateString);
    if (isNaN(logDate.getTime())) return true;
    const now = new Date();
    return (now - logDate) / (1000 * 60 * 60) <= 24;
  };

  const getTypeBadgeStyles = (type) => {
    const t = type?.toLowerCase() || "";
    if (t.includes('leave')) return 'bg-purple-50 text-purple-600 border-purple-100';
    if (t.includes('half')) return 'bg-orange-50 text-orange-600 border-orange-100';
    if (t.includes('late')) return 'bg-red-50 text-red-600 border-red-100';
    return 'bg-gray-50 text-gray-500 border-gray-100';
  };

  // --- 2. FETCH DATA (Backend Integrated) ---
const fetchRequests = async () => {
  if (!token) return;
  try {
    setLoading(true);
    // const res = await axios.get("http://localhost:5000/api/hr/requests", {
    //   headers: { Authorization: `Bearer ${token}` }
    // });
    const url =
  user?.role === "HR"
    ? "http://localhost:5000/api/hr/requests"
    : "http://localhost:5000/api/admin/requests";

const res = await axios.get(url, {
  headers: { Authorization: `Bearer ${token}` }
});

    // Ab res.data direct ek Array hai (Merged Data)
    const allData = Array.isArray(res.data) ? res.data : [];

    // Pending filter
    setRequests(allData.filter(r => {
      const s = (r.status || "").toLowerCase();
      return s === "pending";
    }));

    // History filter
    const processed = allData.filter(r => {
      const s = (r.status || "").toLowerCase();
      return s !== "pending" && s !== "";
    });
    setHistory(processed);

  } catch (err) {
    console.error("Fetch Error:", err);
    setRequests([]); 
  } finally {
    setLoading(false);
  }
};

  useEffect(() => { fetchRequests(); }, [token]);

  // --- 3. ACTIONS (Approve/Reject Logic) ---
//   const triggerConfirmation = (id, actionType, name, reqType) => {
//     setConfirmModal({ show: true, id, actionType, name, reqType });
//   };

//   const handleAction = async () => {
//     const { id, actionType, reqType } = confirmModal;
//     setProcessing(true);
//     try {
//       let endpoint = "";
//       let payload = {};

//       // Dynamic URL Routing based on server.js & collection
//       // if (reqType?.toLowerCase().includes("late")) {
//       //   endpoint = `http://localhost:5000/api/hr/late/${id}`;
//       //   payload = { lateStatus: actionType === "approve" ? "approved" : "rejected" };
//       // } else {
//       //   endpoint = `http://localhost:5000/api/hr/leave/${id}`;
//       //   payload = { status: actionType === "approve" ? "Approved" : "Rejected" };
//       // }
//        if (reqType?.toLowerCase().includes("late")) {
//   endpoint =
//     user?.role === "HR"
//       ? `http://localhost:5000/api/hr/late/${id}`
//       : `http://localhost:5000/api/admin/late/${id}`;

//   payload = {
//     lateStatus: actionType === "approve" ? "approved" : "rejected"
//   };

// } else {
//   endpoint =
//     user?.role === "HR"
//       ? `http://localhost:5000/api/hr/leave/${id}`
//       : `http://localhost:5000/api/admin/leave/${id}`;

//   payload = {
//     status: actionType === "approve" ? "Approved" : "Rejected"
//   };
// }
//       await axios.put(endpoint, payload, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       toast.success(`Request ${actionType}d successfully!`);
      
//       // Update UI state locally
//       const item = requests.find(r => r._id === id);
//       if (item) {
//         setHistory([{ ...item, status: actionType + "d", updatedAt: new Date() }, ...history]);
//         setRequests(requests.filter(r => r._id !== id));
//       }

//     } catch (err) {
//       console.error("Action Error:", err);
//       toast.error(err.response?.data?.msg || "Operation failed.");
//     } finally {
//       setProcessing(false);
//       setConfirmModal({ show: false, id: null, actionType: "", name: "", reqType: "" });
//     }
//   };

// --- 3. ACTIONS (Approve/Reject Logic) ---
  const triggerConfirmation = (id, actionType, name, reqType, employeeId) => {
    setConfirmModal({ show: true, id, actionType, name, reqType, employeeId });
  };

  const handleAction = async () => {
    const { id, actionType, reqType, employeeId } = confirmModal;
    setProcessing(true);
    try {
      let endpoint = "";
      let payload = {};

      const reqTypeLower = reqType?.toLowerCase() || "";

      // 📌 1. LATE REQUEST LOGIC
      if (reqTypeLower.includes("late")) {
        endpoint = user?.role === "HR"
          ? `http://localhost:5000/api/hr/late/${id}`
          : `http://localhost:5000/api/admin/late/${id}`;
        payload = { lateStatus: actionType === "approve" ? "approved" : "rejected" };
      } 
      // 📌 2. TICKET / HELPDESK LOGIC (Naya Add Kiya)
      else if (reqTypeLower.includes("ticket") || reqTypeLower.includes("helpdesk")) {
        endpoint = `http://localhost:5000/api/hr/employees/${employeeId}/tickets/${id}`;
        // Ticket approve hone par 'in-progress' ya 'resolved' set hoga
        payload = { status: actionType === "approve" ? "in-progress" : "closed" };
      } 
      // 📌 3. LEAVE / HALF-DAY LOGIC (Default)
      else {
        endpoint = user?.role === "HR"
          ? `http://localhost:5000/api/hr/leave/${id}`
          : `http://localhost:5000/api/admin/leave/${id}`;
        payload = { status: actionType === "approve" ? "Approved" : "Rejected" };
      }

      await axios.put(endpoint, payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast.success(`Request ${actionType}d successfully!`);
      
      // Update UI state locally
      const item = requests.find(r => r._id === id);
      if (item) {
        setHistory([{ ...item, status: actionType + "d", updatedAt: new Date() }, ...history]);
        setRequests(requests.filter(r => r._id !== id));
      }

    } catch (err) {
      console.error("Action Error:", err);
      toast.error(err.response?.data?.msg || "Operation failed.");
    } finally {
      setProcessing(false);
      setConfirmModal({ show: false, id: null, actionType: "", name: "", reqType: "", employeeId: null });
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center font-black text-[#D4AF37]">
      <FaSpinner className="animate-spin mb-4" size={30} />
      <span className="text-[10px] uppercase tracking-[0.3em]">Syncing HR Vault...</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] p-4 sm:p-8 font-sans relative pb-20">
      
      {/* MODAL */}
      {confirmModal.show && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[2rem] p-8 w-full max-w-[350px] shadow-2xl border-t-8 border-[#D4AF37] animate-in zoom-in duration-300">
            <FaExclamationCircle className="mx-auto text-[#D4AF37] mb-4" size={40} />
            <h3 className="text-lg font-black text-center text-gray-800 uppercase tracking-tighter">Final Decision</h3>
            <p className="text-[11px] text-center text-gray-500 mt-3 leading-relaxed font-medium">
              Are you sure you want to <span className={confirmModal.actionType === 'approve' ? 'text-green-600 font-bold' : 'text-red-600 font-bold uppercase'}>{confirmModal.actionType}</span> the <b>{confirmModal.reqType}</b> request for {confirmModal.name}?
            </p>
            <div className="flex gap-3 mt-8">
              <button onClick={() => setConfirmModal({ show: false })} className="flex-1 py-3 rounded-xl font-black uppercase text-[10px] bg-gray-100 text-gray-400 hover:bg-gray-200 transition-colors">Cancel</button>
              <button onClick={handleAction} disabled={processing} className={`flex-1 py-3 rounded-xl font-black uppercase text-[10px] text-white shadow-lg ${confirmModal.actionType === 'approve' ? 'bg-black shadow-black/20' : 'bg-red-600 shadow-red-200'}`}>
                {processing ? <FaSpinner className="animate-spin mx-auto" /> : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="max-w-5xl mx-auto mb-10 border-b border-[#D4AF37]/20 pb-6 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black italic tracking-tight text-[#333] uppercase">
            Approval <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B8860B] to-[#D4AF37]">Center</span>
          </h2>
          <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em] mt-2">Manage Staff Exceptions</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-2xl border border-[#D4AF37]/20 text-[10px] font-black text-[#D4AF37] uppercase shadow-sm">
          {requests.length} Pending
        </div>
      </div>

      {/* PENDING REQUESTS LIST */}
      <div className="grid grid-cols-1 gap-5 max-w-5xl mx-auto mb-20">
        {requests.length > 0 ? (
          requests.map((req) => (
            <div key={req._id} className="bg-white p-5 sm:p-6 rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.02)] border border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6 border-l-[12px] border-[#D4AF37] hover:shadow-xl transition-all duration-500">
              <div className="flex-1 w-full">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-[#FDFBF5] flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/10 font-black text-sm shadow-inner">
                    {(req.employeeName || req.name || "U").charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-gray-800 uppercase tracking-tight">{req.employeeName || req.name}</h4>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-lg border uppercase tracking-widest ${getTypeBadgeStyles(req.type || req.requestType)}`}>
                      {req.type || req.requestType || "Generic"}
                    </span>
                  </div>
                </div>
                <p className="text-[11px] text-gray-500 font-medium italic mb-3 pl-1 bg-gray-50/50 p-2 rounded-xl mt-2 border-l-2 border-gray-200">
                  "{req.reason || req.message || "No reason specified"}"
                </p>
                <div className="flex items-center gap-4 pl-1">
                  <p className="text-[9px] font-black text-[#B8860B] uppercase tracking-widest flex items-center gap-1.5">
                    <FaCalendarAlt size={10} /> {req.date || new Date(req.createdAt).toLocaleDateString()}
                  </p>
                  {req.time && (
                    <p className="text-[9px] font-black text-red-500 uppercase tracking-widest flex items-center gap-1.5">
                      <FaClock size={10} /> {req.time}
                    </p>
                  )}
                </div>
              </div>
              {/* <div className="flex gap-3 w-full md:w-auto shrink-0">
                <button onClick={() => triggerConfirmation(req._id, "reject", (req.employeeName || req.name), (req.type || req.requestType))} className="flex-1 md:flex-none px-6 py-3.5 rounded-2xl bg-gray-50 text-gray-400 text-[10px] font-black uppercase border border-gray-100 hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all active:scale-95">Reject</button>
                <button onClick={() => triggerConfirmation(req._id, "approve", (req.employeeName || req.name), (req.type || req.requestType))} className="flex-1 md:flex-none px-8 py-3.5 rounded-2xl bg-black text-[#D4AF37] text-[10px] font-black uppercase shadow-xl shadow-black/10 hover:shadow-black/20 transition-all active:scale-95">Approve</button>
              </div> */}
              <div className="flex gap-3 w-full md:w-auto shrink-0">
    <button 
      onClick={() => triggerConfirmation(req._id, "reject", (req.employeeName || req.name), (req.type || req.requestType), (req.employeeId || req.user?._id || req.user))} 
      className="flex-1 md:flex-none px-6 py-3.5 rounded-2xl bg-gray-50 text-gray-400 text-[10px] font-black uppercase border border-gray-100 hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all active:scale-95"
    >
      Reject
    </button>
    <button 
      onClick={() => triggerConfirmation(req._id, "approve", (req.employeeName || req.name), (req.type || req.requestType), (req.employeeId || req.user?._id || req.user))} 
      className="flex-1 md:flex-none px-8 py-3.5 rounded-2xl bg-black text-[#D4AF37] text-[10px] font-black uppercase shadow-xl shadow-black/10 hover:shadow-black/20 transition-all active:scale-95"
    >
      Approve
    </button>
  </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
            <p className="text-gray-300 font-black uppercase text-xs tracking-[0.4em]">Vault is Clear</p>
          </div>
        )}
      </div>

      {/* HISTORY SECTION */}
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-2 bg-white rounded-lg shadow-sm border border-gray-100"><FaHistory className="text-[#D4AF37]" size={14} /></div>
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Decision Logs <span className="text-[9px] lowercase text-gray-300 ml-2">(Last 24 Hours)</span></h3>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-gray-200 to-transparent"></div>
        </div>

        <div className="space-y-4">
          {history.length > 0 ? (
            history.map((log) => {
              const status = (log.status || log.lateStatus || "rejected").toLowerCase();
              const isApp = status.includes("app");
              return (
                <div key={log._id} className="bg-white/70 backdrop-blur-md p-5 rounded-[1.5rem] border border-white shadow-sm flex items-center justify-between group hover:bg-white hover:shadow-md transition-all duration-300">
                  <div className="flex items-center gap-5">
                    <div className={`p-3 rounded-2xl shadow-inner ${isApp ? 'bg-green-50 text-green-500' : 'bg-red-50 text-red-500'}`}>
                      {isApp ? <FaCheckCircle size={18} /> : <FaTimesCircle size={18} />}
                    </div>
                    <div>
                      <p className="text-sm font-black text-gray-700 uppercase tracking-tight">{log.employeeName || log.name}</p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">
                        {log.type || log.requestType} • {new Date(log.updatedAt || log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase border tracking-widest ${isApp ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'}`}>
                    {status}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-10 opacity-20"><p className="text-[10px] font-black uppercase tracking-widest">No Recent Logs</p></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApprovalPage;