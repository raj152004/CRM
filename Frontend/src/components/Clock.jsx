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
    date ? date.toLocaleTimeString("en-US", { hour12: false }) : "--:--:--";

  const getElapsedTime = () => {
    if (!loginTime) return { hours: 0, minutes: 0, seconds: 0 };

    const diff = Math.floor((currentTime - loginTime) / 1000);
    const hours = Math.floor(diff / 3600);
    const minutes = Math.floor((diff % 3600) / 60);
    const seconds = diff % 60;
    return { hours, minutes, seconds };
  };

  const { hours, minutes, seconds } = getElapsedTime();

  const getStatus = () => {
    if (!loginTime) return "Not Logged In";
    if (hours < 4) return "Absent";
    if (hours < 7.5) return "Half Day";
    return "Present";
  };

  const status = getStatus();

  // --- Theme Classes ---
  const smokeWhite = "bg-[#F5F5F5]";
  const metallicGoldText = "text-[#D4AF37]";
  const goldBg = "bg-[#D4AF37]";
  const goldBorder = "border-[#D4AF37]";

  return (
    <div className={`transition-all duration-300 ease-in-out`}>
      {isCollapsed ? (
        <div 
          className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${goldBorder} ${smokeWhite} shadow-md cursor-pointer`}
          title={`Login: ${formatTime(loginTime)} | Status: ${status}`}
        >
          <span className={`text-lg ${metallicGoldText}`}>🕒</span>
        </div>
      ) : (
        <div className={`p-4 rounded-xl border-l-4 ${goldBorder} ${smokeWhite} shadow-lg space-y-3 min-w-50`}>
          <div className="flex items-center justify-between border-b pb-2 border-gray-200">
            <span className={`text-xs font-bold uppercase tracking-widest text-gray-500`}>Attendance</span>
            <span className={`text-lg`}>🕒</span>
          </div>

          {loginTime && (
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase">Login Time</p>
              <p className={`text-sm font-mono font-semibold text-gray-700`}>{formatTime(loginTime)}</p>
            </div>
          )}

          {loginTime && (
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase">Working Duration</p>
              <p className={`text-xl font-mono font-bold ${metallicGoldText} drop-shadow-sm`}>
                {`${String(hours).padStart(2, "0")}h:${String(minutes).padStart(2, "0")}m:${String(seconds).padStart(2, "0")}s`}
              </p>
            </div>
          )}

        
        </div>
      )}
    </div>
  );
};

export default Clock;