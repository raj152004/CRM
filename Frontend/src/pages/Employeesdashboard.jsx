// import React, { useEffect, useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import toast from "react-hot-toast";
// import axios from "axios";
// import { FaBirthdayCake, FaClock, FaExclamationTriangle, FaTimes, FaCalendarAlt, FaBullhorn, FaSpinner } from "react-icons/fa";

// const GOLD_COLORS = ["#D4AF37", "#AA8C2C", "#333333"];
// const OFFICE_COORDS = { lat: 22.7196, lng: 75.8577 };
// const ALLOWED_RADIUS_METERS = 50000;
// const EmployeesDashboard = () => {
//   const { user } = useAuth();
//   const [statusSummary, setStatusSummary] = useState({ completed: 0, pending: 0, delayed: 0 });
//   const [isPunchedIn, setIsPunchedIn] = useState(false);
//   const [attendanceStatus, setAttendanceStatus] = useState("Absent");
//   const [loading, setLoading] = useState(false);
//   const [locationLoading, setLocationLoading] = useState(false);
//   const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
//   const [isHalfDayModalOpen, setIsHalfDayModalOpen] = useState(false);
//   const [isLatePunchModalOpen, setIsLatePunchModalOpen] = useState(false);
//   const [leaveDetails, setLeaveDetails] = useState("");
//   const [halfDayDetails, setHalfDayDetails] = useState("");
//   const [lateReason, setLateReason] = useState("");
//   const [leavePending, setLeavePending] = useState(false);
//   const [halfDayPending, setHalfDayPending] = useState(false);
//   const [latePunchPending, setLatePunchPending] = useState(false);
//   const [upcomingBirthdays, setUpcomingBirthdays] = useState([]);
//   const [showBirthdayCard, setShowBirthdayCard] = useState(false);
//   const [notices, setNotices] = useState([]);
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     if (user) {
//       const today = new Date().toDateString();
//       if (localStorage.getItem(`lateReq_${user.email}`) === today) setLatePunchPending(true);
//       if (localStorage.getItem(`halfDayReq_${user.email}`) === today) setHalfDayPending(true);
//       if (localStorage.getItem(`leaveReq_${user.email}`) === today) setLeavePending(true);
//     }
//   }, [user]);

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       if (!token) return;
//       try {
//         const taskRes = await axios.get("http://localhost:5000/api/tasks/my/status-summary", {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         setStatusSummary(taskRes.data);

//         const attRes = await axios.get("http://localhost:5000/api/attendance/status", {
//           headers: { Authorization: `Bearer ${token}` }
//         });

//         const status = attRes.data;

//         if (status.punchedIn) {
//           setIsPunchedIn(true);
//           setAttendanceStatus(status.status || "Present");
//         }

//         if (status.lateStatus === "pending") {
//           setLatePunchPending(true);
//         } else if (status.lateStatus === "approved" || status.lateStatus === "rejected") {
//           setLatePunchPending(false);
//           localStorage.removeItem(`lateReq_${user?.email}`);
//         }

//         if (status.halfDayStatus === "pending") {
//           setHalfDayPending(true);
//         } else if (status.halfDayStatus === "approved" || status.halfDayStatus === "rejected") {
//           setHalfDayPending(false);
//           localStorage.removeItem(`halfDayReq_${user?.email}`);
//         }

//         if (status.leaveStatus === "pending") {
//           setLeavePending(true);
//         } else if (status.leaveStatus === "approved" || status.leaveStatus === "rejected") {
//           setLeavePending(false);
//           localStorage.removeItem(`leaveReq_${user?.email}`);
//         }

//         const bdayRes = await axios.get("http://localhost:5000/api/employees/birthdays/upcoming", {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         setUpcomingBirthdays(bdayRes.data || []);

//         const noticesRes = await axios.get("http://localhost:5000/api/notices", {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         const liveNotices = noticesRes.data || [];

//         setNotices(liveNotices.slice(0, 4));

//       } catch (err) {
//         console.error("Error fetching dashboard data:", err);
//       }
//     };
//     if (user) fetchDashboardData();
//   }, [user, token]);

//   useEffect(() => {
//     const hasCardBeenShown = sessionStorage.getItem("birthdayCardShown");
//     if (upcomingBirthdays.length > 0 && !hasCardBeenShown) {
//       setShowBirthdayCard(true);
//       sessionStorage.setItem("birthdayCardShown", "true");
//       const timer = setTimeout(() => setShowBirthdayCard(false), 60000);
//       return () => clearTimeout(timer);
//     }
//   }, [upcomingBirthdays]);

//   const calculateDistance = (lat1, lon1, lat2, lon2) => {
//     const R = 6371e3;
//     const rad = Math.PI / 180;
//     const dLat = (lat2 - lat1) * rad;
//     const dLon = (lon2 - lon1) * rad;
//     const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
//     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//     return R * c;
//   };

//   const handleLocationPunch = (actionType) => {
//     if (actionType === "In") {
//       const now = new Date();
//       if (now.getHours() > 10 || (now.getHours() === 10 && now.getMinutes() > 15)) {
//         setIsLatePunchModalOpen(true);
//         return;
//       }
//     }

//     setLocationLoading(true);
//     if (!navigator.geolocation) {
//       toast.error("Location tracking not supported.");
//       setLocationLoading(false);
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         const { latitude, longitude } = position.coords;
//         const distance = calculateDistance(latitude, longitude, OFFICE_COORDS.lat, OFFICE_COORDS.lng);

//         if (distance > ALLOWED_RADIUS_METERS) {
//           toast.error(`Punch Failed: You are ${Math.round(distance)}m away.`);
//           setLocationLoading(false);
//         } else {
//           executePunchAPI(actionType);
//         }
//       },
//       () => {
//         toast.error("Allow location access to Punch In/Out.");
//         setLocationLoading(false);
//       },
//       { enableHighAccuracy: true }
//     );
//   };

//   const executePunchAPI = async (actionType) => {
//     setLoading(true);
//     try {
//       const endpoint = actionType === "In" ? "punch-in" : "punch-out";
//       const res = await axios.post(`http://localhost:5000/api/attendance/${endpoint}`,
//         { email: user?.email, name: user?.name },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       setIsPunchedIn(actionType === "In");
//       setAttendanceStatus(actionType === "In" ? "Present" : "Absent");
//       toast.success(res.data?.msg || `Punched ${actionType} Successfully`);
//     } catch (err) {
//       toast.error(err.response?.data?.msg || "Action Failed");
//     } finally {
//       setLoading(false);
//       setLocationLoading(false);
//     }
//   };

//   const handleLatePunchSubmit = async () => {
//     if (!lateReason.trim()) return toast.error("Please provide a reason for being late");
//     setLoading(true);
//     try {
//       await axios.post("http://localhost:5000/api/attendance/late-request",
//         { reason: lateReason, name: user?.name, email: user?.email },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       toast.success("Late Entry approval sent to HR.");
//       setIsLatePunchModalOpen(false);
//       setLateReason("");
//       setLatePunchPending(true);
//       localStorage.setItem(`lateReq_${user?.email}`, new Date().toDateString());

//     } catch (err) {
//       toast.error(err.response?.data?.msg || "Failed to send request");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleHalfDaySubmit = async () => {
//     if (!halfDayDetails.trim()) return toast.error("Please provide a reason");
//     setLoading(true);
//     try {
//       await axios.post("http://localhost:5000/api/leave/halfday",
//         { reason: halfDayDetails, name: user?.name, email: user?.email },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       toast.success("Half Day request sent for approval.");
//       setIsHalfDayModalOpen(false);
//       setHalfDayDetails("");
//       setHalfDayPending(true);
//       localStorage.setItem(`halfDayReq_${user?.email}`, new Date().toDateString());

//     } catch (err) {
//       toast.error(err.response?.data?.msg || "Failed to submit request");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleLeaveSubmit = async () => {
//     if (!leaveDetails.trim()) return toast.error("Please provide leave details");
//     setLoading(true);
//     try {
//       await axios.post("http://localhost:5000/api/leave",
//         { reason: leaveDetails, name: user?.name, email: user?.email },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       toast.success("Leave application sent for approval.");
//       setIsLeaveModalOpen(false);
//       setLeaveDetails("");
//       setLeavePending(true);
//       localStorage.setItem(`leaveReq_${user?.email}`, new Date().toDateString());

//     } catch (err) {
//       toast.error(err.response?.data?.msg || "Failed to submit leave");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const total = (statusSummary.completed || 0) + (statusSummary.pending || 0) + (statusSummary.delayed || 0);

//   return (
//     <div className="p-4 sm:p-6 bg-[#F5F5F5] min-h-screen font-sans relative">

//       {/* BIRTHDAY CARD MODAL */}
//       {showBirthdayCard && upcomingBirthdays.length > 0 && (
//         <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-md p-4 animate-in fade-in zoom-in duration-500">
//           <div className="bg-white relative w-full max-w-sm sm:max-w-md rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(212,175,55,0.3)] border border-[#D4AF37]/40 text-center overflow-hidden">
//             <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B]"></div>
//             <button onClick={() => setShowBirthdayCard(false)} className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors z-20 shadow-sm">
//               <FaTimes size={12} />
//             </button>
//             <div className="relative z-10">
//               <div className="w-20 h-20 mx-auto bg-[#FDFBF5] rounded-full flex items-center justify-center border border-[#D4AF37]/30 shadow-inner mb-5">
//                 <FaBirthdayCake className="text-[#D4AF37]" size={35} />
//               </div>
//               <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em] mb-2">Upcoming Celebration</p>
//               <h2 className="text-2xl sm:text-3xl font-black text-gray-800 uppercase italic tracking-tight leading-tight mb-4">Office <span className="text-[#D4AF37]">Birthdays</span></h2>
//               <div className="bg-gray-50/80 rounded-2xl p-4 border border-gray-100 mb-6 shadow-sm">
//                 {upcomingBirthdays.map((b, index) => (
//                   <div key={index} className="py-2 first:pt-0 last:pb-0 border-b border-gray-100 last:border-0 flex justify-between items-center text-left">
//                     <p className="text-sm font-black text-gray-800 uppercase">{b.name}</p>
//                     <p className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest mt-0.5"><FaCalendarAlt className="inline mb-0.5 mr-1" /> {b.date}</p>
//                   </div>
//                 ))}
//               </div>
//               <div className="w-full h-1.5 bg-gray-100 rounded-full mt-8 overflow-hidden">
//                 <div className="h-full bg-[#D4AF37] rounded-full" style={{ animation: 'shrink 60s linear forwards' }}></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* LATE PUNCH MODAL */}
//       {isLatePunchModalOpen && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
//           <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl border-t-4 border-red-500">
//             <div className="flex items-center gap-3 mb-2">
//               <FaClock className="text-red-500" size={24} />
//               <h3 className="text-lg font-black uppercase italic text-gray-800">Late Entry Detected</h3>
//             </div>
//             <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-4">Time is past 10:15 AM</p>
//             <textarea
//               className="w-full bg-[#F5F5F5] border-2 border-gray-100 focus:border-red-400 p-4 rounded-xl text-black font-medium outline-none transition-all resize-none placeholder:text-gray-400 text-sm"
//               placeholder="Please provide the reason for your late arrival for HR approval."
//               rows={3} value={lateReason} onChange={(e) => setLateReason(e.target.value)}
//             />
//             <div className="flex gap-3 mt-5">
//               <button onClick={() => setIsLatePunchModalOpen(false)} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-gray-100 text-gray-600">Cancel</button>
//               <button onClick={handleLatePunchSubmit} disabled={loading} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-red-500 text-white shadow-lg">{loading ? <FaSpinner className="animate-spin mx-auto" /> : "Request"}</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* LEAVE MODAL */}
//       {isLeaveModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
//           <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl border-t-4 border-[#D4AF37]">
//             <h3 className="text-lg font-black uppercase italic text-[#D4AF37] mb-1">Apply For Leave</h3>
//             <textarea
//               className="w-full bg-[#F5F5F5] border-2 border-gray-100 focus:border-[#D4AF37] p-4 rounded-xl text-black font-medium outline-none transition-all resize-none placeholder:text-gray-400 mt-4"
//               placeholder="Reason and dates for leave..."
//               rows={4} value={leaveDetails} onChange={(e) => setLeaveDetails(e.target.value)}
//             />
//             <div className="flex gap-3 mt-5">
//               <button onClick={() => setIsLeaveModalOpen(false)} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-gray-100 text-gray-600">Cancel</button>
//               <button onClick={handleLeaveSubmit} disabled={loading} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-[#D4AF37] text-white shadow-lg">{loading ? "..." : "SEND"}</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* HALF DAY MODAL */}
//       {isHalfDayModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
//           <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl border-t-4 border-[#D4AF37]">
//             <h3 className="text-lg font-black uppercase italic text-[#D4AF37] mb-1">Apply For Half Day</h3>
//             <textarea
//               className="w-full bg-[#F5F5F5] border-2 border-gray-100 focus:border-[#D4AF37] p-4 rounded-xl text-black font-medium outline-none transition-all resize-none placeholder:text-gray-400 text-sm mt-4"
//               placeholder="Specify reason for half day..."
//               rows={3} value={halfDayDetails} onChange={(e) => setHalfDayDetails(e.target.value)}
//             />
//             <div className="flex gap-3 mt-5">
//               <button onClick={() => setIsHalfDayModalOpen(false)} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-gray-100 text-gray-600">Cancel</button>
//               <button onClick={handleHalfDaySubmit} disabled={loading} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-[#D4AF37] text-white shadow-lg">{loading ? "..." : "SEND"}</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* HEADER & ATTENDANCE TERMINAL */}
//       <div className="mb-8 border-b border-[#D4AF37]/30 pb-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
//         <div>
//           <h2 className="text-2xl font-black tracking-tight text-gray-800 uppercase italic leading-none">Operational <span className="text-[#D4AF37]">Overview</span></h2>
//           <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.3em] mt-1">Clearance Level: {user?.role}</p>
//         </div>

//         <div className="bg-white p-4 rounded-2xl shadow-lg border border-[#D4AF37]/20 flex flex-col md:flex-row items-center gap-4 w-full lg:w-auto">
//           <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 w-full md:w-auto">

//             {/* PUNCH IN / WAITING BUTTON */}
//             <button
//               onClick={() => handleLocationPunch("In")}
//               disabled={loading || locationLoading || isPunchedIn || latePunchPending}
//               className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest text-[10px] transition-all transform active:scale-95 shadow-md flex items-center justify-center gap-2 ${latePunchPending
//                   ? "bg-yellow-500 text-white cursor-not-allowed"
//                   : isPunchedIn
//                     ? "bg-gray-200 text-gray-400"
//                     : "bg-[#D4AF37] text-white hover:bg-[#AA8C2C]"
//                 }`}
//             >
//               {latePunchPending ? "Pending" : locationLoading && !isPunchedIn ? <FaSpinner className="animate-spin" /> : "Punch In"}
//             </button>

//             <button
//               onClick={() => handleLocationPunch("Out")}
//               disabled={loading || locationLoading || !isPunchedIn}
//               className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest text-[10px] transition-all transform active:scale-95 shadow-md flex items-center justify-center gap-2 ${!isPunchedIn ? "bg-gray-200 text-gray-400" : "bg-black text-white hover:bg-gray-800"
//                 }`}
//             >
//               {locationLoading && isPunchedIn ? <FaSpinner className="animate-spin" /> : "Punch Out"}
//             </button>

//             {!isPunchedIn && attendanceStatus === "Absent" && (
//               <button
//                 onClick={() => !halfDayPending && setIsHalfDayModalOpen(true)}
//                 disabled={halfDayPending}
//                 className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-xl font-bold uppercase text-[10px] border-2 transition-all ${halfDayPending
//                     ? "border-gray-200 text-gray-400 bg-gray-50 cursor-not-allowed"
//                     : "border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white"
//                   }`}
//               >
//                 {halfDayPending ? "Pending" : "Half Day"}
//               </button>
//             )}

//             <button
//               onClick={() => !leavePending && setIsLeaveModalOpen(true)}
//               disabled={leavePending}
//               className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-xl font-bold uppercase text-[10px] shadow-md transition-all ${leavePending
//                   ? "bg-gray-300 text-gray-500 cursor-not-allowed"
//                   : "bg-gray-800 text-white hover:bg-black"
//                 }`}
//             >
//               {leavePending ? "Pending" : "Leave"}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* SUMMARY CARDS */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 mb-8">
//         {[
//           { label: "Total Tasks", value: total, border: "border-black", color: "text-black" },
//           { label: "Completed", value: statusSummary.completed, border: "border-[#D4AF37]", color: "text-[#D4AF37]" },
//           { label: "Pending", value: statusSummary.pending, border: "border-gray-400", color: "text-gray-700" },
//           { label: "Delayed", value: statusSummary.delayed, border: "border-red-600", color: "text-red-600" },
//         ].map((card, i) => (
//           <div key={i} className={`bg-white p-3 sm:p-4 rounded-xl shadow-sm border-l-4 sm:border-l-[5px] ${card.border} transition-all hover:shadow-md hover:-translate-y-1`}>
//             <p className="text-[8px] sm:text-[9px] font-black text-gray-400 uppercase tracking-widest mb-0.5 sm:mb-1 truncate">{card.label}</p>
//             <p className={`text-lg sm:text-xl font-black ${card.color}`}>{card.value || 0}</p>
//           </div>
//         ))}
//       </div>

//       {/* YAHAN UPDATE KIYA: API se aane wale Live Notices Mapping */}
//       <div className="max-w-4xl mx-auto pb-8">
//         <div className="flex items-center mb-4">
//           <FaBullhorn className="text-[#D4AF37] ml-2 mr-2" />
//           <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Official Broadcasts</h3>
//           <div className="h-[1px] flex-1 bg-[#D4AF37]/20 mx-4"></div>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {notices.length > 0 ? (
//             notices.map((notice) => (
//               <div key={notice._id || notice.id} className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border-l-4 border-[#D4AF37] relative overflow-hidden group hover:shadow-md transition-all">
//                 {notice.type === "urgent" && <div className="absolute top-0 right-0 bg-red-500 text-white text-[8px] font-black uppercase px-2 py-1 rounded-bl-lg">Urgent</div>}
//                 <h4 className="text-sm font-bold text-gray-800 mb-2 pr-10 truncate">{notice.title}</h4>
//                 <p className="text-xs text-gray-500 font-medium mb-4 leading-relaxed line-clamp-2">{notice.message || notice.text}</p>
//                 <p className="text-[9px] font-black text-[#D4AF37] uppercase tracking-widest border-t border-gray-100 pt-3">
//                   {notice.date || (notice.createdAt ? new Date(notice.createdAt).toLocaleDateString('en-GB') : "Recently")}
//                 </p>
//               </div>
//             ))
//           ) : (
//             <div className="col-span-full py-8 text-center bg-white/50 rounded-xl border border-dashed border-gray-200">
//               <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">No Active Broadcasts</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EmployeesDashboard;
import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import axios from "axios";
import { FaBirthdayCake, FaClock, FaExclamationTriangle, FaTimes, FaCalendarAlt, FaBullhorn, FaSpinner } from "react-icons/fa";

const GOLD_COLORS = ["#D4AF37", "#AA8C2C", "#333333"];
const OFFICE_COORDS = { lat: 22.7196, lng: 75.8577 };
const ALLOWED_RADIUS_METERS = 50000;

const EmployeesDashboard = () => {
  const { user } = useAuth();
  const [statusSummary, setStatusSummary] = useState({ completed: 0, pending: 0, delayed: 0 });
  const [isPunchedIn, setIsPunchedIn] = useState(false);
  const [isShiftCompleted, setIsShiftCompleted] = useState(false); // NAYA ADD KIYA: Shift complete hone ke baad lock karne ke liye
  const [attendanceStatus, setAttendanceStatus] = useState("Absent");
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [isHalfDayModalOpen, setIsHalfDayModalOpen] = useState(false);
  const [isLatePunchModalOpen, setIsLatePunchModalOpen] = useState(false);
  const [leaveDetails, setLeaveDetails] = useState("");
  const [halfDayDetails, setHalfDayDetails] = useState("");
  const [lateReason, setLateReason] = useState("");
  const [leavePending, setLeavePending] = useState(false);
  const [halfDayPending, setHalfDayPending] = useState(false);
  const [latePunchPending, setLatePunchPending] = useState(false);
  const [isLateApproved, setIsLateApproved] = useState(false);
  const [upcomingBirthdays, setUpcomingBirthdays] = useState([]);
  const [showBirthdayCard, setShowBirthdayCard] = useState(false);
  const [notices, setNotices] = useState([]);
  const token = localStorage.getItem("token");

  // Initial Local Storage Check
  useEffect(() => {
    if (user) {
      const today = new Date().toDateString();
      if (localStorage.getItem(`lateReq_${user.email}`) === today) setLatePunchPending(true);
      if (localStorage.getItem(`halfDayReq_${user.email}`) === today) setHalfDayPending(true);
      if (localStorage.getItem(`leaveReq_${user.email}`) === today) setLeavePending(true);
    }
  }, [user]);

  // Data Fetching & Live Sync Logic
  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!token) return;
      try {
        // 1. Task Summary
        const taskRes = await axios.get("http://localhost:5000/api/tasks/my/status-summary", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStatusSummary(taskRes.data);

        // 2. Attendance & Approvals Sync
        const attRes = await axios.get("http://localhost:5000/api/attendance/status", {
          headers: { Authorization: `Bearer ${token}` }
        });

        const status = attRes.data;

        // --- PUNCH IN / PUNCH OUT LOGIC FIX ---
        if (status.punchedOut) {
          setIsShiftCompleted(true);
          setIsPunchedIn(false);
          setAttendanceStatus("Shift Completed");
        } else if (status.punchedIn) {
          setIsPunchedIn(true);
          setIsShiftCompleted(false);
          setAttendanceStatus(status.status || "Present");
        } else {
          setIsPunchedIn(false);
          setIsShiftCompleted(false);
          setAttendanceStatus("Absent");
        }

        // --- LATE PUNCH FIX ---
        const currentLateStatus = (status.lateStatus || "").toLowerCase();
        if (currentLateStatus === "pending") {
          setLatePunchPending(true);
          setIsLateApproved(false);
        } else if (currentLateStatus === "approved") {
          setLatePunchPending(false);
          setIsLateApproved(true);
          localStorage.removeItem(`lateReq_${user?.email}`);
        } else {
          setLatePunchPending(false);
          setIsLateApproved(false);
          localStorage.removeItem(`lateReq_${user?.email}`);
        }

        // --- HALF DAY FIX ---
        const currentHalfDayStatus = (status.halfDayStatus || "").toLowerCase();
        if (currentHalfDayStatus === "pending") {
          setHalfDayPending(true);
        } else {
          setHalfDayPending(false);
          localStorage.removeItem(`halfDayReq_${user?.email}`);
        }

        // --- LEAVE FIX ---
        const currentLeaveStatus = (status.leaveStatus || "").toLowerCase();
        if (currentLeaveStatus === "pending") {
          setLeavePending(true);
        } else {
          setLeavePending(false);
          localStorage.removeItem(`leaveReq_${user?.email}`);
        }

        // 3. Birthdays
        const bdayRes = await axios.get("http://localhost:5000/api/employees/birthdays/upcoming", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUpcomingBirthdays(bdayRes.data || []);

        // 4. Notices
        const noticesRes = await axios.get("http://localhost:5000/api/notices", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const liveNotices = noticesRes.data || [];
        setNotices(liveNotices.slice(0, 4));

      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    };

    if (user) {
      fetchDashboardData();
      const interval = setInterval(fetchDashboardData, 10000);
      return () => clearInterval(interval);
    }
  }, [user, token]);

  useEffect(() => {
    const hasCardBeenShown = sessionStorage.getItem("birthdayCardShown");
    if (upcomingBirthdays.length > 0 && !hasCardBeenShown) {
      setShowBirthdayCard(true);
      sessionStorage.setItem("birthdayCardShown", "true");
      const timer = setTimeout(() => setShowBirthdayCard(false), 10000);
      return () => clearTimeout(timer);
    }
  }, [upcomingBirthdays]);

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3;
    const rad = Math.PI / 180;
    const dLat = (lat2 - lat1) * rad;
    const dLon = (lon2 - lon1) * rad;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const handleLocationPunch = (actionType) => {
    if (actionType === "In" && !isLateApproved) { 
      const now = new Date();
      if (now.getHours() > 10 || (now.getHours() === 10 && now.getMinutes() > 15)) {
        setIsLatePunchModalOpen(true);
        return;
      }
    }
    setLocationLoading(true);
    if (!navigator.geolocation) {
      toast.error("Location tracking not supported.");
      setLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const distance = calculateDistance(latitude, longitude, OFFICE_COORDS.lat, OFFICE_COORDS.lng);

        if (distance > ALLOWED_RADIUS_METERS) {
          toast.error(`Punch Failed: You are ${Math.round(distance)}m away.`);
          setLocationLoading(false);
        } else {
          executePunchAPI(actionType);
        }
      },
      () => {
        toast.error("Allow location access to Punch In/Out.");
        setLocationLoading(false);
      },
      { enableHighAccuracy: true }
    );
  };

  const executePunchAPI = async (actionType) => {
    setLoading(true);
    try {
      const endpoint = actionType === "In" ? "punch-in" : "punch-out";
      const res = await axios.post(`http://localhost:5000/api/attendance/${endpoint}`,
        { email: user?.email, name: user?.name },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // --- UI UPDATE ON SUCCESSFUL PUNCH ---
      if (actionType === "In") {
        setIsPunchedIn(true);
        setAttendanceStatus("Present");
      } else {
        setIsPunchedIn(false);
        setIsShiftCompleted(true); // Yahan shift lock ho jayegi
        setAttendanceStatus("Shift Completed");
      }

      toast.success(res.data?.msg || `Punched ${actionType} Successfully`);
    } catch (err) {
      toast.error(err.response?.data?.msg || "Action Failed");
    } finally {
      setLoading(false);
      setLocationLoading(false);
    }
  };

  const handleLatePunchSubmit = async () => {
    if (!lateReason.trim()) return toast.error("Please provide a reason for being late");
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/attendance/late-request",
        { reason: lateReason, name: user?.name, email: user?.email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Late Entry approval sent to HR.");
      setIsLatePunchModalOpen(false);
      setLateReason("");
      setLatePunchPending(true);
      localStorage.setItem(`lateReq_${user?.email}`, new Date().toDateString());

    } catch (err) {
      toast.error(err.response?.data?.msg || "Failed to send request");
    } finally {
      setLoading(false);
    }
  };

  const handleHalfDaySubmit = async () => {
    if (!halfDayDetails.trim()) return toast.error("Please provide a reason");
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/leave/halfday",
        { reason: halfDayDetails, name: user?.name, email: user?.email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Half Day request sent for approval.");
      setIsHalfDayModalOpen(false);
      setHalfDayDetails("");
      setHalfDayPending(true);
      localStorage.setItem(`halfDayReq_${user?.email}`, new Date().toDateString());

    } catch (err) {
      toast.error(err.response?.data?.msg || "Failed to submit request");
    } finally {
      setLoading(false);
    }
  };

  const handleLeaveSubmit = async () => {
    if (!leaveDetails.trim()) return toast.error("Please provide leave details");
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/leave",
        { reason: leaveDetails, name: user?.name, email: user?.email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Leave application sent for approval.");
      setIsLeaveModalOpen(false);
      setLeaveDetails("");
      setLeavePending(true);
      localStorage.setItem(`leaveReq_${user?.email}`, new Date().toDateString());

    } catch (err) {
      toast.error(err.response?.data?.msg || "Failed to submit leave");
    } finally {
      setLoading(false);
    }
  };

  const total = (statusSummary.completed || 0) + (statusSummary.pending || 0) + (statusSummary.delayed || 0);

  return (
    <div className="p-4 sm:p-6 bg-[#F5F5F5] min-h-screen font-sans relative">

      {/* BIRTHDAY CARD MODAL */}
      {showBirthdayCard && upcomingBirthdays.length > 0 && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-md p-4 animate-in fade-in zoom-in duration-500">
          <div className="bg-white relative w-full max-w-sm sm:max-w-md rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(212,175,55,0.3)] border border-[#D4AF37]/40 text-center overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B]"></div>
            <button onClick={() => setShowBirthdayCard(false)} className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors z-20 shadow-sm">
              <FaTimes size={12} />
            </button>
            <div className="relative z-10">
              <div className="w-20 h-20 mx-auto bg-[#FDFBF5] rounded-full flex items-center justify-center border border-[#D4AF37]/30 shadow-inner mb-5">
                <FaBirthdayCake className="text-[#D4AF37]" size={35} />
              </div>
              <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em] mb-2">Upcoming Celebration</p>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-800 uppercase italic tracking-tight leading-tight mb-4">Office <span className="text-[#D4AF37]">Birthdays</span></h2>
              <div className="bg-gray-50/80 rounded-2xl p-4 border border-gray-100 mb-6 shadow-sm">
                {upcomingBirthdays.map((b, index) => (
                  <div key={index} className="py-2 first:pt-0 last:pb-0 border-b border-gray-100 last:border-0 flex justify-between items-center text-left">
                    <p className="text-sm font-black text-gray-800 uppercase">{b.name}</p>
                    <p className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest mt-0.5"><FaCalendarAlt className="inline mb-0.5 mr-1" /> {b.date}</p>
                  </div>
                ))}
              </div>
              <div className="w-full h-1.5 bg-gray-100 rounded-full mt-8 overflow-hidden">
                <div className="h-full bg-[#D4AF37] rounded-full" style={{ animation: 'shrink 60s linear forwards' }}></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LATE PUNCH MODAL */}
      {isLatePunchModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl border-t-4 border-red-500">
            <div className="flex items-center gap-3 mb-2">
              <FaClock className="text-red-500" size={24} />
              <h3 className="text-lg font-black uppercase italic text-gray-800">Late Entry Detected</h3>
            </div>
            <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-4">Time is past 10:15 AM</p>
            <textarea
              className="w-full bg-[#F5F5F5] border-2 border-gray-100 focus:border-red-400 p-4 rounded-xl text-black font-medium outline-none transition-all resize-none placeholder:text-gray-400 text-sm"
              placeholder="Please provide the reason for your late arrival for HR approval."
              rows={3} value={lateReason} onChange={(e) => setLateReason(e.target.value)}
            />
            <div className="flex gap-3 mt-5">
              <button onClick={() => setIsLatePunchModalOpen(false)} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-gray-100 text-gray-600">Cancel</button>
              <button onClick={handleLatePunchSubmit} disabled={loading} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-red-500 text-white shadow-lg">{loading ? <FaSpinner className="animate-spin mx-auto" /> : "Request"}</button>
            </div>
          </div>
        </div>
      )}

      {/* LEAVE MODAL */}
      {isLeaveModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl border-t-4 border-[#D4AF37]">
            <h3 className="text-lg font-black uppercase italic text-[#D4AF37] mb-1">Apply For Leave</h3>
            <textarea
              className="w-full bg-[#F5F5F5] border-2 border-gray-100 focus:border-[#D4AF37] p-4 rounded-xl text-black font-medium outline-none transition-all resize-none placeholder:text-gray-400 mt-4"
              placeholder="Reason and dates for leave..."
              rows={4} value={leaveDetails} onChange={(e) => setLeaveDetails(e.target.value)}
            />
            <div className="flex gap-3 mt-5">
              <button onClick={() => setIsLeaveModalOpen(false)} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-gray-100 text-gray-600">Cancel</button>
              <button onClick={handleLeaveSubmit} disabled={loading} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-[#D4AF37] text-white shadow-lg">{loading ? "..." : "SEND"}</button>
            </div>
          </div>
        </div>
      )}

      {/* HALF DAY MODAL */}
      {isHalfDayModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl border-t-4 border-[#D4AF37]">
            <h3 className="text-lg font-black uppercase italic text-[#D4AF37] mb-1">Apply For Half Day</h3>
            <textarea
              className="w-full bg-[#F5F5F5] border-2 border-gray-100 focus:border-[#D4AF37] p-4 rounded-xl text-black font-medium outline-none transition-all resize-none placeholder:text-gray-400 text-sm mt-4"
              placeholder="Specify reason for half day..."
              rows={3} value={halfDayDetails} onChange={(e) => setHalfDayDetails(e.target.value)}
            />
            <div className="flex gap-3 mt-5">
              <button onClick={() => setIsHalfDayModalOpen(false)} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-gray-100 text-gray-600">Cancel</button>
              <button onClick={handleHalfDaySubmit} disabled={loading} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-[#D4AF37] text-white shadow-lg">{loading ? "..." : "SEND"}</button>
            </div>
          </div>
        </div>
      )}

      {/* HEADER & ATTENDANCE TERMINAL */}
      <div className="mb-8 border-b border-[#D4AF37]/30 pb-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-gray-800 uppercase italic leading-none">Operational <span className="text-[#D4AF37]">Overview</span></h2>
          <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.3em] mt-1">Clearance Level: {user?.role}</p>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-lg border border-[#D4AF37]/20 flex flex-col md:flex-row items-center gap-4 w-full lg:w-auto">
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 w-full md:w-auto">

            {/* PUNCH IN / WAITING BUTTON - Updated with isShiftCompleted Logic */}
            <button
              onClick={() => handleLocationPunch("In")}
              disabled={loading || locationLoading || isPunchedIn || latePunchPending || isShiftCompleted}
              className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest text-[10px] transition-all transform active:scale-95 shadow-md flex items-center justify-center gap-2 ${
                isShiftCompleted
                  ? "bg-green-50 text-green-600 border border-green-200 cursor-not-allowed"
                  : latePunchPending
                    ? "bg-yellow-500 text-white cursor-not-allowed"
                    : isPunchedIn
                      ? "bg-gray-200 text-gray-400"
                      : "bg-[#D4AF37] text-white hover:bg-[#AA8C2C]"
                }`}
            >
              {isShiftCompleted ? "Done For Today" : latePunchPending ? "Pending" : locationLoading && !isPunchedIn ? <FaSpinner className="animate-spin" /> : "Punch In"}
            </button>

            {/* PUNCH OUT BUTTON - Updated with isShiftCompleted Logic */}
            <button
              onClick={() => handleLocationPunch("Out")}
              disabled={loading || locationLoading || !isPunchedIn || isShiftCompleted}
              className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest text-[10px] transition-all transform active:scale-95 shadow-md flex items-center justify-center gap-2 ${
                isShiftCompleted
                  ? "bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed"
                  : !isPunchedIn 
                    ? "bg-gray-200 text-gray-400" 
                    : "bg-black text-white hover:bg-gray-800"
                }`}
            >
              {locationLoading && isPunchedIn ? <FaSpinner className="animate-spin" /> : "Punch Out"}
            </button>

            {!isPunchedIn && attendanceStatus === "Absent" && !isShiftCompleted && (
              <button
                onClick={() => !halfDayPending && setIsHalfDayModalOpen(true)}
                disabled={halfDayPending}
                className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-xl font-bold uppercase text-[10px] border-2 transition-all ${halfDayPending
                    ? "border-gray-200 text-gray-400 bg-gray-50 cursor-not-allowed"
                    : "border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white"
                  }`}
              >
                {halfDayPending ? "Pending" : "Half Day"}
              </button>
            )}

            {!isShiftCompleted && (
              <button
                onClick={() => !leavePending && setIsLeaveModalOpen(true)}
                disabled={leavePending}
                className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-xl font-bold uppercase text-[10px] shadow-md transition-all ${leavePending
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-gray-800 text-white hover:bg-black"
                  }`}
              >
                {leavePending ? "Pending" : "Leave"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 mb-8">
        {[
          { label: "Total Tasks", value: total, border: "border-black", color: "text-black" },
          { label: "Completed", value: statusSummary.completed, border: "border-[#D4AF37]", color: "text-[#D4AF37]" },
          { label: "Pending", value: statusSummary.pending, border: "border-gray-400", color: "text-gray-700" },
          { label: "Delayed", value: statusSummary.delayed, border: "border-red-600", color: "text-red-600" },
        ].map((card, i) => (
          <div key={i} className={`bg-white p-3 sm:p-4 rounded-xl shadow-sm border-l-4 sm:border-l-[5px] ${card.border} transition-all hover:shadow-md hover:-translate-y-1`}>
            <p className="text-[8px] sm:text-[9px] font-black text-gray-400 uppercase tracking-widest mb-0.5 sm:mb-1 truncate">{card.label}</p>
            <p className={`text-lg sm:text-xl font-black ${card.color}`}>{card.value || 0}</p>
          </div>
        ))}
      </div>

      {/* NOTICES */}
      <div className="max-w-4xl mx-auto pb-8">
        <div className="flex items-center mb-4">
          <FaBullhorn className="text-[#D4AF37] ml-2 mr-2" />
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Official Broadcasts</h3>
          <div className="h-[1px] flex-1 bg-[#D4AF37]/20 mx-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notices.length > 0 ? (
            notices.map((notice) => (
              <div key={notice._id || notice.id} className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border-l-4 border-[#D4AF37] relative overflow-hidden group hover:shadow-md transition-all">
                {notice.type === "urgent" && <div className="absolute top-0 right-0 bg-red-500 text-white text-[8px] font-black uppercase px-2 py-1 rounded-bl-lg">Urgent</div>}
                <h4 className="text-sm font-bold text-gray-800 mb-2 pr-10 truncate">{notice.title}</h4>
                <p className="text-xs text-gray-500 font-medium mb-4 leading-relaxed line-clamp-2">{notice.message || notice.text}</p>
                <p className="text-[9px] font-black text-[#D4AF37] uppercase tracking-widest border-t border-gray-100 pt-3">
                  {notice.date || (notice.createdAt ? new Date(notice.createdAt).toLocaleDateString('en-GB') : "Recently")}
                </p>
              </div>
            ))
          ) : (
            <div className="col-span-full py-8 text-center bg-white/50 rounded-xl border border-dashed border-gray-200">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">No Active Broadcasts</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeesDashboard;