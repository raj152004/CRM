

// import React, { useEffect, useState } from "react";
// import { useAuth } from "../context/AuthContext"; 
// import toast from "react-hot-toast";

// const DailyReportPage = () => {
//   const { user, token } = useAuth();
//   const [reportText, setReportText] = useState("");
//   const [alreadySubmitted, setAlreadySubmitted] = useState(false);
//   const [loading, setLoading] = useState(true);

//   // Theme Constants
//   const smokeWhite = "bg-[#F5F5F5]";
//   const metallicGold = "text-[#D4AF37]";
//   const goldBg = "bg-[#D4AF37]";
//   const goldBorder = "border-[#D4AF37]";

//   // Check if report is already submitted
//   useEffect(() => {
//     const checkReport = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/report/check", {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         const data = await res.json();
//         if (res.ok) {
//           if (data.hasSubmittedReport) {
//             setAlreadySubmitted(true);
//             setReportText(data.report?.content || "");
//           }
//         }
//       } catch (err) {
//         console.error("Error checking report:", err);
//         toast.error("Failed to check report status");
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (token) checkReport();
//   }, [token]);

//   const handleSubmit = async () => {
//     if (!reportText.trim()) return toast.error("Report cannot be empty");

//     try {
//       const res = await fetch("http://localhost:5000/api/report/submit", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ content: reportText }),
//       });

//       const data = await res.json();
//       if (res.ok) {
//         toast.success("Report submitted successfully");
//         setAlreadySubmitted(true);
//       } else {
//         toast.error(data.message || "Report submission failed");
//       }
//     } catch (err) {
//       console.error("Submit report error:", err);
//       toast.error("Something went wrong");
//     }
//   };

//   if (loading) return (
//     <div className={`min-h-screen ${smokeWhite} flex items-center justify-center`}>
//        <p className={`font-black uppercase tracking-widest ${metallicGold} animate-pulse`}>Syncing Registry...</p>
//     </div>
//   );

//   return (
//     <div className={`min-h-screen ${smokeWhite} p-4 md:p-10 font-sans`}>
//       <div className="max-w-2xl mx-auto">
        
//         {/* Header Section */}
//         <div className="mb-8 border-b border-[#D4AF37]/30 pb-4">
//           <h2 className="text-2xl font-black tracking-tight text-gray-800 uppercase italic">
//             Work <span className={metallicGold}>Log Registry</span>
//           </h2>
//           <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">
//             Submit your daily performance brief
//           </p>
//         </div>

//         {/* Content Card */}
//         <div className="bg-white rounded-2xl shadow-xl border border-[#D4AF37]/10 overflow-hidden">
//           <div className="p-6 md:p-10">
//             {alreadySubmitted ? (
//               <div className="space-y-6">
//                 <div className="flex items-center gap-3 bg-green-50 p-4 rounded-xl border border-green-100">
//                   <span className="text-xl">✅</span>
//                   <div>
//                     <p className="text-sm font-bold text-green-700 uppercase">Submission Confirmed</p>
//                     <p className="text-[10px] text-green-600 font-medium">Your report for today has been logged in the system.</p>
//                   </div>
//                 </div>
                
//                 <div className="space-y-2">
//                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Archived Content</label>
//                   <textarea
//                     className="w-full bg-[#F5F5F5] border-2 border-gray-100 p-4 rounded-xl text-gray-600 font-medium outline-none resize-none"
//                     value={reportText}
//                     readOnly
//                     rows={8}
//                   />
//                 </div>
//               </div>
//             ) : (
//               <div className="space-y-6">
//                 <div className="space-y-2">
//                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Daily Briefing</label>
//                   <textarea
//                     className="w-full bg-white border-2 border-gray-100 focus:border-[#D4AF37] p-4 rounded-xl text-black font-medium outline-none transition-all placeholder:text-gray-300"
//                     placeholder="Summarize your tasks, achievements, and hurdles for today..."
//                     value={reportText}
//                     onChange={(e) => setReportText(e.target.value)}
//                     rows={8}
//                   />
//                 </div>

//                 <button
//                   className={`w-full ${goldBg} hover:bg-[#AA8C2C] text-white font-black py-4 rounded-xl shadow-lg shadow-[#D4AF37]/20 transition-all duration-300 transform active:scale-95 uppercase tracking-[0.2em] text-sm`}
//                   onClick={handleSubmit}
//                 >
//                   SEND
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* Footer of the Card */}
//           <div className="bg-gray-50 p-4 border-t border-gray-100 text-center">
//             <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">
//               Authorized Personnel Registry • {new Date().toLocaleDateString('en-GB')}
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DailyReportPage;
import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext"; 
import toast from "react-hot-toast";

const DailyReportPage = () => {
  const { user } = useAuth();
  const [reportText, setReportText] = useState("");
  const [alreadySubmitted, setAlreadySubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  // Theme Constants
  const smokeWhite = "bg-[#F5F5F5]";
  const metallicGold = "text-[#D4AF37]";
  const goldBg = "bg-[#D4AF37]";

  const token = localStorage.getItem("token");

  // Check if report is already submitted
  useEffect(() => {
    const checkReport = async () => {
      if (!token) return;
      try {
        const res = await fetch("http://localhost:5000/api/report/check", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        
        if (res.ok) {
          // Assuming backend returns an object that indicates submission
          // Examples: data.hasSubmittedReport, data.isSubmitted, or simply checks if data exists
          if (data.hasSubmittedReport || data.submitted || data.report) {
            setAlreadySubmitted(true);
            setReportText(data.report?.content || data.content || "");
          }
        }
      } catch (err) {
        console.error("Error checking report:", err);
      } finally {
        setLoading(false);
      }
    };

    checkReport();
  }, [token]);

  const handleSubmit = async () => {
    if (!reportText.trim()) return toast.error("Report cannot be empty");
    
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/report/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ 
          content: reportText,
          name: user?.name,     // Sent to bypass validation if required by backend
          email: user?.email    // Sent to bypass validation if required by backend
        }),
      });

      const data = await res.json();
      
      if (res.ok) {
        toast.success("Report submitted successfully");
        setAlreadySubmitted(true);
      } else {
        toast.error(data.message || data.msg || "Report submission failed");
      }
    } catch (err) {
      console.error("Submit report error:", err);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className={`min-h-screen ${smokeWhite} flex items-center justify-center`}>
       <p className={`font-black uppercase tracking-widest ${metallicGold} animate-pulse`}>Syncing Registry...</p>
    </div>
  );

  return (
    <div className={`min-h-screen ${smokeWhite} p-4 md:p-10 font-sans`}>
      <div className="max-w-2xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-8 border-b border-[#D4AF37]/30 pb-4">
          <h2 className="text-2xl font-black tracking-tight text-gray-800 uppercase italic">
            Work <span className={metallicGold}>Log Registry</span>
          </h2>
          <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">
            Submit your daily performance brief
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-[#D4AF37]/10 overflow-hidden">
          <div className="p-6 md:p-10">
            {alreadySubmitted ? (
              <div className="space-y-6 animate-in fade-in zoom-in duration-500">
                <div className="flex items-center gap-3 bg-green-50 p-4 rounded-xl border border-green-100">
                  <span className="text-xl">✅</span>
                  <div>
                    <p className="text-sm font-bold text-green-700 uppercase">Submission Confirmed</p>
                    <p className="text-[10px] text-green-600 font-medium">Your report for today has been logged in the system.</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Archived Content</label>
                  <textarea
                    className="w-full bg-[#F5F5F5] border-2 border-gray-100 p-4 rounded-xl text-gray-600 font-medium outline-none resize-none text-sm"
                    value={reportText}
                    readOnly
                    rows={8}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Daily Briefing</label>
                  <textarea
                    className="w-full bg-white border-2 border-gray-100 focus:border-[#D4AF37] p-4 rounded-xl text-black font-medium outline-none transition-all placeholder:text-gray-300 text-sm"
                    placeholder="Summarize your tasks, achievements, and hurdles for today..."
                    value={reportText}
                    onChange={(e) => setReportText(e.target.value)}
                    rows={8}
                  />
                </div>

                <button
                  className={`w-full ${goldBg} hover:bg-[#AA8C2C] text-white font-black py-4 rounded-xl shadow-lg shadow-[#D4AF37]/20 transition-all duration-300 transform active:scale-95 uppercase tracking-[0.2em] text-sm`}
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? "PROCESSING..." : "SEND REPORT"}
                </button>
              </div>
            )}
          </div>

          {/* Footer of the Card */}
          <div className="bg-gray-50 p-4 border-t border-gray-100 text-center">
            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">
              Authorized Personnel Registry • {new Date().toLocaleDateString('en-GB')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyReportPage;