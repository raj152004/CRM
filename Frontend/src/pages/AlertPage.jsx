import React, { useState, useEffect } from "react";
import { FaBroadcastTower, FaBell, FaInfoCircle } from "react-icons/fa";


const AlertPage = () => {
  // Dummy Data (Baad mein Admin API se connect karenge)
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      title: "Holiday Announcement",
      message: "The office will remain closed on 15th April for the festive season.",
      date: "10 Apr 2026",
      type: "info",
      postedBy: "Admin"
    },
    {
      id: 2,
      title: "New Policy Update",
      message: "Please review the updated attendance policy in the HR manual.",
      date: "08 Apr 2026",
      type: "urgent",
      postedBy: "HR Department"
    }
  ]);

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 border-b border-[#D4AF37]/30 pb-4">
          <h2 className="text-2xl font-black italic tracking-tight text-gray-800 uppercase">
            Official <span className="text-[#D4AF37]">Broadcasts</span>
          </h2>
          <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">
            Stay updated with system-wide announcements
          </p>
        </div>

        {/* Alerts List */}
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div 
              key={alert.id} 
              className="bg-white rounded-2xl p-6 shadow-sm border-l-8 border-[#D4AF37] hover:shadow-md transition-all relative overflow-hidden group"
            >
              {alert.type === "urgent" && (
                <div className="absolute top-0 right-0 bg-red-600 text-white text-[8px] font-black uppercase px-3 py-1 rounded-bl-xl tracking-tighter">
                  Urgent Priority
                </div>
              )}
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gray-50 rounded-xl text-[#D4AF37]">
                  <FaBroadcastTower size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="text-lg font-bold text-gray-800 uppercase italic tracking-tight">{alert.title}</h4>
                  </div>
                  <p className="text-gray-600 text-sm font-medium mb-4 leading-relaxed">
                    {alert.message}
                  </p>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                    <span className="text-[9px] font-black text-[#B8860B] uppercase tracking-widest flex items-center gap-1">
                      <FaBell size={10} /> Sent By: {alert.postedBy}
                    </span>
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                      {alert.date}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {alerts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
            <FaInfoCircle className="mx-auto text-gray-300 mb-4" size={40} />
            <p className="text-gray-400 font-black uppercase text-xs tracking-widest">No Active Broadcasts Found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertPage;