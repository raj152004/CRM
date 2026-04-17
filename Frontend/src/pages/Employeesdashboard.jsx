import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import axios from "axios";
import { FaBirthdayCake, FaClock, FaTimes, FaCalendarAlt, FaBullhorn, FaSpinner } from "react-icons/fa";

const OFFICE_COORDS = { lat: 22.67782, lng: 75.83395 };
const ALLOWED_RADIUS_METERS = 50;

const EmployeesDashboard = () => {
  const { user } = useAuth();
  const [statusSummary, setStatusSummary] = useState({ completed: 0, pending: 0, delayed: 0 });
  
  // --- Attendance States ---
  const [isPunchedIn, setIsPunchedIn] = useState(false);
  const [isShiftCompleted, setIsShiftCompleted] = useState(false);
  const [attendanceStatus, setAttendanceStatus] = useState("Absent");
  
  // --- Request States ---
  const [latePunchPending, setLatePunchPending] = useState(false);
  const [isLateApproved, setIsLateApproved] = useState(false);
  const [halfDayPending, setHalfDayPending] = useState(false);
  const [leavePending, setLeavePending] = useState(false);

  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [isHalfDayModalOpen, setIsHalfDayModalOpen] = useState(false);
  const [isLatePunchModalOpen, setIsLatePunchModalOpen] = useState(false);
  const [leaveDetails, setLeaveDetails] = useState("");
  const [halfDayDetails, setHalfDayDetails] = useState("");
  const [lateReason, setLateReason] = useState("");
  const [upcomingBirthdays, setUpcomingBirthdays] = useState([]);
  const [showBirthdayCard, setShowBirthdayCard] = useState(false);
  const [notices, setNotices] = useState([]);
  const token = localStorage.getItem("token");

  const fetchDashboardData = async () => {
    if (!token || !user) return;
    try {
      const taskRes = await axios.get("http://localhost:5000/api/tasks/my/status-summary", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStatusSummary(taskRes.data);

      const attRes = await axios.get("http://localhost:5000/api/attendance/status", {
        headers: { Authorization: `Bearer ${token}` }
      });

      const status = attRes.data;

      // 1. Shift Status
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

      // 2. HR Approvals Check
      setLatePunchPending(status.lateStatus === "pending");
      setIsLateApproved(status.lateStatus === "approved");
      setHalfDayPending(status.halfDayStatus === "pending");
      setLeavePending(status.leaveStatus === "pending");

      // 🔥 3. AUTO PUNCH-IN LOGIC (Jab HR Approve Karegi) 🔥
      if (status.lateStatus === "approved" && !status.punchedIn && !isPunchedIn) {
        try {
          await axios.post("http://localhost:5000/api/attendance/punch-in",
            { email: user?.email, name: user?.name },
            { headers: { Authorization: `Bearer ${token}` } }
          );
          setIsPunchedIn(true);
          setAttendanceStatus("Present");
          toast.success("HR Approved Late Request! Auto Punched In.");
        } catch (err) {
          console.error("Auto Punch-In failed:", err);
        }
      }

      const bdayRes = await axios.get("http://localhost:5000/api/employees/birthdays/upcoming", { headers: { Authorization: `Bearer ${token}` } });
      setUpcomingBirthdays(bdayRes.data || []);

      const noticesRes = await axios.get("http://localhost:5000/api/notices", { headers: { Authorization: `Bearer ${token}` } });
      setNotices((noticesRes.data || []).slice(0, 4));

    } catch (err) {
      console.error("Sync Error:", err);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 10000); // Har 10 sec check karega ki HR ne approve kiya ya nahi
    return () => clearInterval(interval);
  }, [user]);

  useEffect(() => {
    const hasCardBeenShown = sessionStorage.getItem("birthdayCardShown");
    if (upcomingBirthdays.length > 0 && !hasCardBeenShown) {
      setShowBirthdayCard(true);
      sessionStorage.setItem("birthdayCardShown", "true");
      const timer = setTimeout(() => setShowBirthdayCard(false), 60000);
      return () => clearTimeout(timer);
    }
  }, [upcomingBirthdays]);

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3;
    const rad = Math.PI / 180;
    const dLat = (lat2 - lat1) * rad;
    const dLon = (lon2 - lon1) * rad;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  };

  const handleLocationPunch = (actionType) => {
    // 🔥 PUNCH IN TIME CHECK 🔥
    if (actionType === "In" && !isLateApproved) {
      const now = new Date();
      // Agar 10:15 AM ke baad Punch In dabaya
      if (now.getHours() > 10 || (now.getHours() === 10 && now.getMinutes() > 15)) {
        setIsLatePunchModalOpen(true); // Modal khul jayega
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

      toast.success(res.data?.msg || `Punched ${actionType} Successfully`);
      fetchDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.msg || "Action Failed");
    } finally {
      setLoading(false);
      setLocationLoading(false);
    }
  };

  // --- Modal Submit Handlers ---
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
      setLatePunchPending(true); // Button ko 'Pending...' me badal dega
      setLateReason("");
    } catch (err) { toast.error("Failed to send request"); } 
    finally { setLoading(false); }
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
      setHalfDayPending(true);
      setHalfDayDetails("");
    } catch (err) { toast.error("Failed to submit request"); } 
    finally { setLoading(false); }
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
      setLeavePending(true);
      setLeaveDetails("");
    } catch (err) { toast.error("Failed to submit leave"); } 
    finally { setLoading(false); }
  };

  const total = (statusSummary.completed || 0) + (statusSummary.pending || 0) + (statusSummary.delayed || 0);

  return (
    <div className="p-4 sm:p-6 bg-[#F5F5F5] min-h-screen font-sans relative">

      {/* BIRTHDAY MODAL */}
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
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl border-t-4 border-[#D4AF37]">
            <h3 className="text-lg font-black uppercase italic text-[#D4AF37] mb-1">Apply For Leave</h3>
            <textarea
              className="w-full bg-[#F5F5F5] border-2 border-gray-100 focus:border-[#D4AF37] p-4 rounded-xl text-black font-medium outline-none transition-all resize-none placeholder:text-gray-400 mt-4"
              placeholder="Reason and dates for leave..."
              rows={4} value={leaveDetails} onChange={(e) => setLeaveDetails(e.target.value)}
            />
            <div className="flex gap-3 mt-5">
              <button onClick={() => setIsLeaveModalOpen(false)} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-gray-100 text-gray-600">Cancel</button>
              <button onClick={handleLeaveSubmit} disabled={loading} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-[#D4AF37] text-white shadow-lg">{loading ? <FaSpinner className="animate-spin mx-auto" /> : "SEND"}</button>
            </div>
          </div>
        </div>
      )}

      {/* HALF DAY MODAL */}
      {isHalfDayModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl border-t-4 border-[#D4AF37]">
            <h3 className="text-lg font-black uppercase italic text-[#D4AF37] mb-1">Apply For Half Day</h3>
            <textarea
              className="w-full bg-[#F5F5F5] border-2 border-gray-100 focus:border-[#D4AF37] p-4 rounded-xl text-black font-medium outline-none transition-all resize-none placeholder:text-gray-400 text-sm mt-4"
              placeholder="Specify reason for half day..."
              rows={3} value={halfDayDetails} onChange={(e) => setHalfDayDetails(e.target.value)}
            />
            <div className="flex gap-3 mt-5">
              <button onClick={() => setIsHalfDayModalOpen(false)} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-gray-100 text-gray-600">Cancel</button>
              <button onClick={handleHalfDaySubmit} disabled={loading} className="flex-1 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] bg-[#D4AF37] text-white shadow-lg">{loading ? <FaSpinner className="animate-spin mx-auto" /> : "SEND"}</button>
            </div>
          </div>
        </div>
      )}

      {/* HEADER & ATTENDANCE TERMINAL */}
      <div className="mb-8 border-b border-[#D4AF37]/30 pb-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-gray-800 uppercase italic leading-none">Operational <span className="text-[#D4AF37]">Overview</span></h2>
          <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.3em] mt-1">Status: {attendanceStatus}</p>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-lg border border-[#D4AF37]/20 flex flex-col md:flex-row items-center gap-4 w-full lg:w-auto">
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 w-full md:w-auto">

            {/* 🔥 PUNCH IN BUTTON */}
            <button
              onClick={() => handleLocationPunch("In")}
              disabled={locationLoading || isPunchedIn || isShiftCompleted || latePunchPending}
              className={`w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest text-[10px] transition-all shadow-md flex items-center justify-center gap-2 ${
                isShiftCompleted 
                  ? "bg-green-100 text-green-600 cursor-not-allowed border border-green-200" 
                  : (isPunchedIn || latePunchPending)
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-[#D4AF37] text-white hover:bg-[#AA8C2C] active:scale-95"
              }`}
            >
              {isShiftCompleted ? "Done For Today ✅" : latePunchPending ? "Pending" : isPunchedIn ? "Punched In" : locationLoading ? <FaSpinner className="animate-spin" /> : "Punch In"}
            </button>

            {/* 🔥 PUNCH OUT BUTTON */}
            <button
              onClick={() => handleLocationPunch("Out")}
              disabled={locationLoading || !isPunchedIn || isShiftCompleted}
              className={`w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest text-[10px] transition-all shadow-md ${
                (!isPunchedIn || isShiftCompleted) 
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                  : "bg-black text-white hover:bg-gray-800 active:scale-95"
              }`}
            >
              {locationLoading && isPunchedIn ? <FaSpinner className="animate-spin mx-auto" /> : "Punch Out"}
            </button>

            {/* 🔥 HALF DAY & LEAVE BUTTONS */}
            {!isShiftCompleted && (
              <>
                <button
                  onClick={() => setIsHalfDayModalOpen(true)}
                  disabled={halfDayPending || isShiftCompleted}
                  className={`w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold uppercase text-[10px] border-2 transition-all ${
                    halfDayPending 
                      ? "border-gray-200 text-gray-400 bg-gray-50 cursor-not-allowed" 
                      : "border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white active:scale-95"
                  }`}
                >
                  {halfDayPending ? "Pending" : "Half Day"}
                </button>

                <button
                  onClick={() => setIsLeaveModalOpen(true)}
                  disabled={leavePending || isShiftCompleted}
                  className={`w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold uppercase text-[10px] shadow-md transition-all ${
                    leavePending 
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
                      : "bg-gray-800 text-white hover:bg-black active:scale-95"
                  }`}
                >
                  {leavePending ? "Pending" : "Leave"}
                </button>
              </>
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