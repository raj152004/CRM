import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaBroadcastTower, FaBell, FaInfoCircle, FaSpinner } from "react-icons/fa";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext"; // path check kar lena
const AlertPage = () => {
  const { user } = useContext(AuthContext);

  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
const [message, setMessage] = useState("");
const [sending, setSending] = useState(false);

  const fetchAlerts = async () => {
  try {
    setLoading(true);
    const token = localStorage.getItem("token");

    const res = await axios.get("http://localhost:5000/api/employees/get/All-notice", {
      headers: { Authorization: `Bearer ${token}` }
    });

    setAlerts(res.data.notices || []);
  } catch (error) {
    console.error("Failed to fetch alerts:", error);
    setAlerts([]);
  } finally {
    setLoading(false);
  }
};
const createNotice = async () => {
  try {
    if (!title || !message) {
      alert("Please fill all fields");
      return;
    }

    setSending(true);
    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/hr/create-notice",
      { title, message },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    alert("Notice sent successfully ✅");

    // reset fields
    setTitle("");
    setMessage("");

    // refresh list
    fetchAlerts();

  } catch (error) {
    console.error(error);
    alert("Failed to send notice ❌");
  } finally {
    setSending(false);
  }
};

useEffect(() => {
  fetchAlerts();
}, []);
  

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex flex-col items-center justify-center">
        <FaSpinner className="animate-spin text-[#D4AF37] mb-4" size={40} />
        <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em] animate-pulse">
          Fetching Broadcasts...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 border-b border-[#D4AF37]/30 pb-4">
          <h2 className="text-2xl font-black italic tracking-tight text-gray-800 uppercase">
            Official <span className="text-[#D4AF37]">Broadcasts</span>
          </h2>
          <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em] mt-1">
            Stay updated with system-wide announcements
          </p>
        </div>
        {(user?.role === "HR" || user?.role === "admin") && (
       <div className="bg-white p-5 rounded-xl shadow mb-6">
  <h3 className="text-lg font-bold mb-3">Create Notice</h3>

  <input
    type="text"
    placeholder="Enter title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    className="w-full border p-2 mb-3 rounded"
  />

  <textarea
    placeholder="Enter message"
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    className="w-full border p-2 mb-3 rounded"
  />

  <button
    onClick={createNotice}
    disabled={sending}
    className="bg-[#D4AF37] text-white px-4 py-2 rounded hover:bg-[#b8962f]"
  >
    {sending ? "Sending..." : "Send Notice"}
  </button>
</div>
)}
        {/* Alerts List */}
        <div className="space-y-6">
          {alerts.map((alert) => (
            <div
              key={alert._id || alert.id}
              className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border-l-8 border-[#D4AF37] hover:shadow-md transition-all relative overflow-hidden group"
            >
              {alert.type === "urgent" && (
                <div className="absolute top-0 right-0 bg-red-600 text-white text-[8px] font-black uppercase px-3 py-1 rounded-bl-xl tracking-tighter shadow-sm">
                  Urgent Priority
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className="p-3 bg-gray-50 rounded-xl text-[#D4AF37] shrink-0 mt-1">
                  <FaBroadcastTower size={20} />
                </div>

                <div className="flex-1 w-full overflow-hidden">
                  <div className="flex justify-between items-center mb-1 pr-16 sm:pr-0">
                    <h4 className="text-lg font-bold text-gray-800 uppercase italic tracking-tight truncate">
                      {alert.title}
                    </h4>
                  </div>

                  <p className="text-gray-600 text-sm font-medium mb-4 leading-relaxed">
                    {alert.message}
                  </p>

                  {alert.bannerUrl && (
                    <div className="w-full h-48 sm:h-64 mb-5 rounded-xl overflow-hidden border border-gray-100 shadow-inner bg-gray-50">
                      <img
                        src={alert.bannerUrl}
                        alt="Announcement Banner"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                    <span className="text-[9px] font-black text-[#B8860B] uppercase tracking-widest flex items-center gap-1.5">
                      <FaBell size={10} className="text-[#D4AF37]" />
                      Sent By: <span className="text-gray-700">{alert.createdBy?.name || "Admin"}</span>
                    </span>
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                      {alert.date || (alert.createdAt ? new Date(alert.createdAt).toLocaleDateString('en-GB') : "N/A")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {alerts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200 shadow-sm mt-4">
            <FaInfoCircle className="mx-auto text-gray-300 mb-4" size={40} />
            <p className="text-gray-400 font-black uppercase text-xs tracking-widest">
              No Active Broadcasts Found
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertPage;