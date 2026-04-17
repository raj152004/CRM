import React, { useEffect, useState } from "react";

const Clock = ({ isCollapsed }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [loginTime, setLoginTime] = useState(() => {
    const stored = localStorage.getItem("loginTime");
    return stored ? new Date(parseInt(stored)) : null;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (date) =>
    date ? date.toLocaleTimeString("en-US", { hour12: true, hour: '2-digit', minute: '2-digit' }) : "--:--";

  const getElapsedTime = () => {
    if (!loginTime) return { hours: 0, minutes: 0, seconds: 0 };

    const diff = Math.floor((currentTime - loginTime) / 1000);
    const hours = Math.floor(diff / 3600);
    const minutes = Math.floor((diff % 3600) / 60);
    const seconds = diff % 60;
    return { hours, minutes, seconds };
  };

  const { hours, minutes, seconds } = getElapsedTime();

  return (
    <div className="transition-all duration-300 ease-in-out w-full">
      {isCollapsed ? (
        // COLLAPSED STATE: Chota sa ek sleek button
        <div 
          className="flex items-center justify-center w-10 h-10 mx-auto rounded-xl border border-[#D4AF37]/30 bg-[#FDFBF5] shadow-sm cursor-pointer hover:bg-[#D4AF37] hover:text-white transition-colors group"
          title={`Login: ${formatTime(loginTime)}`}
        >
          <span className="text-sm text-[#D4AF37] group-hover:text-white transition-colors">⏱️</span>
        </div>
      ) : (
        // EXPANDED STATE: Compact & Premium Widget
        <div className="p-3 rounded-xl border border-[#D4AF37]/20 bg-[#FDFBF5] shadow-sm w-full relative overflow-hidden">
          {/* Subtle Gold line on top */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#B8860B]"></div>
          
          <div className="flex justify-between items-center mb-1.5 mt-1">
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-800">Active Live Time</span>
            {loginTime && (
              <span className="flex items-center gap-1 text-[8px] font-black text-[#D4AF37] uppercase tracking-widest animate-pulse">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span> Live
              </span>
            )}
          </div>

          {loginTime ? (
            <div className="flex flex-col">
              {/* Working Duration (Tight Font) */}
              <div className="text-2xl leading-none font-black font-mono text-gray-500 tracking-tight">
                {String(hours).padStart(2, "0")}<span className="text-[#D4AF37] mx-0.5">:</span>
                {String(minutes).padStart(2, "0")}<span className="text-[#D4AF37] mx-0.5">:</span>
                {String(seconds).padStart(2, "0")}
              </div>
              
              {/* Login Time (Very small and subtle at bottom) */}
              <div className="mt-2 pt-1.5 border-t border-gray-200/60">
                <span className="text-[9px] font-bold text-gray-800 uppercase tracking-widest flex items-center gap-1">
                 Log-In: <span className="text-gray-600">{formatTime(loginTime)}</span>
                </span>
              </div>
            </div>
          ) : (
            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest py-2 text-center">
              Not Logged In
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Clock;