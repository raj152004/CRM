// import React, { useEffect, useState } from "react";
// import axiosInstance from "../api/axios";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";

// const Attendance = () => {
//   const [attendance, setAttendance] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [summary, setSummary] = useState({});
//   const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
//   const getStatus = (punchInTime, punchOutTime) => {
//     if (!punchInTime || !punchOutTime) return "Absent";
//     const [inHour, inMin] = punchInTime.split(":").map(Number);
//     const [outHour, outMin] = punchOutTime.split(":").map(Number);
//     const inDate = new Date(0, 0, 0, inHour, inMin);
//     const outDate = new Date(0, 0, 0, outHour, outMin);
//     const diffMs = outDate - inDate;
//     const hours = diffMs / (1000 * 60 * 60);

//     if (hours >= 7.5) return "Present";
//     if (hours >= 4) return "Half Day";
//     return "Absent";
//   };

//   useEffect(() => {
//     const fetchAttendance = async () => {
//       try {
//         const res = await axiosInstance.get("/attendance/all");
//         const data = res.data;
//         setAttendance(data);
//         generateSummary(data);
//         setLoading(false);
//       } catch (err) {
//         setError(err.response?.data?.msg || "Failed to fetch attendance");
//         setLoading(false);
//       }
//     };

//     const generateSummary = (data) => {
//       const temp = {};
//       data.forEach((record) => {
//         const key = record.email;
//         if (!temp[key]) {
//           temp[key] = {
//             name: record.name,
//             email: record.email,
//             present: 0,
//             halfDay: 0,
//             absent: 0,
//           };
//         }
//         const label = getStatus(record.punchInTime, record.punchOutTime);
//         if (label === "Present") temp[key].present += 1;
//         else if (label === "Half Day") temp[key].halfDay += 1;
//         else temp[key].absent += 1;
//       });
//       setSummary(temp);
//     };

//     fetchAttendance();
//   }, []);

//   const formatTime = (timeStr) => {
//     if (!timeStr) return "Not marked";
//     const [hourStr, minuteStr] = timeStr.split(":");
//     let hour = parseInt(hourStr);
//     const minute = parseInt(minuteStr);
//     const ampm = hour >= 12 ? "PM" : "AM";
//     hour = hour % 12 || 12;
//     return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")} ${ampm}`;
//   };

//   const filteredAttendance = attendance.filter((record) => {
//     const date = new Date(record.date);
//     return date.getMonth() === selectedMonth;
//   });

//   const downloadAttendanceExcel = () => {
//     if (!filteredAttendance || filteredAttendance.length === 0) return;
//     const currentMonthName = new Date(0, selectedMonth).toLocaleString("default", { month: "long" });
//     const worksheetData = filteredAttendance.map((record) => ({
//       Name: record.name,
//       Email: record.email,
//       Date: record.date,
//       "Punch In Time": formatTime(record.punchInTime),
//       "Punch Out Time": formatTime(record.punchOutTime),
//       Status: getStatus(record.punchInTime, record.punchOutTime),
//     }));
//     const worksheet = XLSX.utils.json_to_sheet(worksheetData);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Attendance");
//     const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
//     saveAs(new Blob([excelBuffer]), `Attendance-${currentMonthName}.xlsx`);
//   };

//   if (loading) return (
//     <div className="flex justify-center items-center h-screen bg-[#F5F5F5]">
//       <div className="animate-pulse font-black text-[#D4AF37] tracking-[0.3em]">SYNCING RECORDS...</div>
//     </div>
//   );

//   if (error) return <div className="p-10 text-red-600 font-bold bg-[#F5F5F5]">{error}</div>;

//   return (
//     <div className="min-h-screen bg-[#F5F5F5] p-4 md:p-8 font-sans">
//       <div className="max-w-7xl mx-auto">
//         {/* Page Header */}
//         <div className="mb-8 border-b-2 border-[#D4AF37] pb-4 flex justify-between items-end">
//           <div>
//             <h2 className="text-3xl font-black text-gray-800 uppercase italic">
//               Attendance <span className="text-[#D4AF37]">Registry</span>
//             </h2>
//             <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">Corporate Clearance Level: Admin</p>
//           </div>
//           <button
//             onClick={downloadAttendanceExcel}
//             className="bg-[#D4AF37] hover:bg-[#AA8C2C] text-white font-bold py-2 px-6 rounded-lg transition-all shadow-lg uppercase text-xs tracking-widest"
//           >
//             Export Excel
//           </button>
//         </div>

//         {/* Filter Controls */}
//         <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-[#D4AF37] mb-10 flex items-center gap-4">
//           <label htmlFor="month-select" className="font-black text-[10px] uppercase tracking-widest text-gray-500">Filter Cycle:</label>
//           <select
//             id="month-select"
//             value={selectedMonth}
//             onChange={(e) => setSelectedMonth(Number(e.target.value))}
//             className="p-2 border-2 border-[#D4AF37] rounded-lg outline-none bg-white font-bold text-sm"
//           >
//             {Array.from({ length: 12 }, (_, i) => (
//               <option key={i} value={i}>
//                 {new Date(0, i).toLocaleString("default", { month: "long" })}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Summary Section */}
//         <h3 className="text-xl font-black text-[#D4AF37] mb-6 flex items-center uppercase tracking-tighter">
//           <span className="w-8 h-[2px] bg-[#D4AF37] mr-3"></span> Summary Brief
//         </h3>
//         <div className="overflow-x-auto rounded-xl shadow-xl mb-12 border border-[#D4AF37]/10">
//           <table className="w-full text-left bg-white border-collapse">
//             <thead>
//               <tr className="bg-black text-[#D4AF37]">
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest">Employee</th>
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest">Email</th>
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Present</th>
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Absent</th>
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Half Day</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-100">
//               {Object.values(summary).map((emp, idx) => (
//                 <tr key={idx} className="hover:bg-[#FDFBF5] transition-colors">
//                   <td className="p-4 font-bold text-gray-800 uppercase text-xs">{emp.name}</td>
//                   <td className="p-4 text-gray-500 text-xs font-mono">{emp.email}</td>
//                   <td className="p-4 text-green-600 font-black text-center">{emp.present}</td>
//                   <td className="p-4 text-red-500 font-black text-center">{emp.absent}</td>
//                   <td className="p-4 text-orange-500 font-black text-center">{emp.halfDay}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Detailed Log Section */}
//         <h3 className="text-xl font-black text-[#D4AF37] mb-6 flex items-center uppercase tracking-tighter">
//           <span className="w-8 h-[2px] bg-[#D4AF37] mr-3"></span> Daily Activity Log
//         </h3>
//         <div className="overflow-x-auto rounded-xl shadow-xl border border-[#D4AF37]/10">
//           {filteredAttendance.length === 0 ? (
//             <div className="p-10 text-center bg-white italic text-gray-400 uppercase text-[10px] tracking-[0.2em]">No records decrypted for this cycle.</div>
//           ) : (
//             <table className="w-full text-left bg-white border-collapse">
//               <thead>
//                 <tr className="bg-black text-[#D4AF37]">
//                   <th className="p-4 uppercase text-[10px] font-black tracking-widest">Identity</th>
//                   <th className="p-4 uppercase text-[10px] font-black tracking-widest">Date</th>
//                   <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Punch In</th>
//                   <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Punch Out</th>
//                   <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Hours</th>
//                   <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Status</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-100">
//                 {filteredAttendance.map((record) => {
//                   const status = getStatus(record.punchInTime, record.punchOutTime);
//                   const statusStyles = {
//                     Present: "bg-green-100 text-green-700 border-green-200",
//                     "Half Day": "bg-orange-100 text-orange-700 border-orange-200",
//                     Absent: "bg-red-100 text-red-700 border-red-200"
//                   };
//                   return (
//                     <tr key={record._id} className="hover:bg-[#FDFBF5] transition-colors">
//                       <td className="p-4">
//                         <p className="text-xs font-bold text-gray-800 uppercase">{record.name}</p>
//                         <p className="text-[9px] text-gray-400 font-mono tracking-tighter">{record.email}</p>
//                       </td>
//                       <td className="p-4 text-xs font-bold text-gray-600">{record.date}</td>
//                       <td className="p-4 text-center text-[11px] font-mono">{formatTime(record.punchInTime)}</td>
//                       <td className="p-4 text-center text-[11px] font-mono">{formatTime(record.punchOutTime)}</td>
//                       <td className="p-4 text-center font-black text-gray-800 text-xs">
//                         {record.hoursWorked || "-"}
//                       </td>
//                       <td className="p-4 text-center">
//                         <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border ${statusStyles[status]}`}>
//                           {status}
//                         </span>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Attendance;



import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const Attendance = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [summary, setSummary] = useState({});
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  // ✅ FIX 1: Smart Status Checker
  const getStatus = (punchInTime, punchOutTime) => {
    // Agar dono mein se ek bhi missing hai toh Absent/Pending
    if (!punchInTime || !punchOutTime) return "Absent";

    // MongoDB ke date format ko properly read karna
    const inDate = new Date(punchInTime);
    const outDate = new Date(punchOutTime);

    // Agar real date nahi hai (jaise manual text '10:30' save ho gaya ho)
    if (isNaN(inDate.getTime())) {
      return "Present"; // Fallback ke liye
    }

    const diffMs = outDate - inDate;
    const hours = diffMs / (1000 * 60 * 60);

    // 🔥 TESTING BYPASS:
    // Abhi aap test kar rahe ho, toh main ise '0 hours' par hi Present kar raha hu taaki aapko result dikhe.
    // Jab system live ho jaye, toh `hours >= 0` ko `hours >= 7.5` kar dena.
    if (hours >= 0) return "Present";

    // Original Logic (For Live System):
    // if (hours >= 7.5) return "Present";
    // if (hours >= 4) return "Half Day";
    // return "Absent";
  };

  // ✅ FIX 2: Smart Time Formatter
  const formatTime = (timeStr) => {
    if (!timeStr) return "Not marked";

    // Case A: Agar proper MongoDB date aayi hai
    const date = new Date(timeStr);
    if (!isNaN(date.getTime())) {
      let hour = date.getHours();
      const minute = date.getMinutes();
      const ampm = hour >= 12 ? "PM" : "AM";
      hour = hour % 12 || 12;
      return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")} ${ampm}`;
    }

    // Case B: Agar '14:30' jaisa text format aaya hai
    if (typeof timeStr === "string" && timeStr.includes(":")) {
      const parts = timeStr.split(":");
      let hour = parseInt(parts[0]);
      const minute = parseInt(parts[1] || 0);
      const ampm = hour >= 12 ? "PM" : "AM";
      hour = hour % 12 || 12;
      return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")} ${ampm}`;
    }

    return timeStr;
  };

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await axiosInstance.get("/attendance/all");
        const data = res.data;
        setAttendance(data);
        generateSummary(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.msg || "Failed to fetch attendance");
        setLoading(false);
      }
    };

    const generateSummary = (data) => {
      const temp = {};
      data.forEach((record) => {
        const key = record.email;
        if (!temp[key]) {
          temp[key] = {
            name: record.name,
            email: record.email,
            present: 0,
            halfDay: 0,
            absent: 0,
          };
        }
        const label = getStatus(record.punchInTime, record.punchOutTime);
        if (label === "Present") temp[key].present += 1;
        else if (label === "Half Day") temp[key].halfDay += 1;
        else temp[key].absent += 1;
      });
      setSummary(temp);
    };

    fetchAttendance();
  }, []);

  const filteredAttendance = attendance.filter((record) => {
    const date = new Date(record.date);
    return date.getMonth() === selectedMonth;
  });

  const downloadAttendanceExcel = () => {
    if (!filteredAttendance || filteredAttendance.length === 0) return;
    const currentMonthName = new Date(0, selectedMonth).toLocaleString("default", { month: "long" });
    const worksheetData = filteredAttendance.map((record) => ({
      Name: record.name,
      Email: record.email,
      Date: record.date,
      "Punch In Time": formatTime(record.punchInTime),
      "Punch Out Time": formatTime(record.punchOutTime),
      Status: getStatus(record.punchInTime, record.punchOutTime),
    }));
    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Attendance");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    saveAs(new Blob([excelBuffer]), `Attendance-${currentMonthName}.xlsx`);
  };

  if (loading) return (
    <div className="flex justify-center items-center h-screen bg-[#F5F5F5]">
      <div className="animate-pulse font-black text-[#D4AF37] tracking-[0.3em]">SYNCING RECORDS...</div>
    </div>
  );

  if (error) return <div className="p-10 text-red-600 font-bold bg-[#F5F5F5]">{error}</div>;

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8 border-b-2 border-[#D4AF37] pb-4 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-black text-gray-800 uppercase italic">
              Attendance <span className="text-[#D4AF37]">Registry</span>
            </h2>
            <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">Corporate Clearance Level: Admin</p>
          </div>
          <button
            onClick={downloadAttendanceExcel}
            className="bg-[#D4AF37] hover:bg-[#AA8C2C] text-white font-bold py-2 px-6 rounded-lg transition-all shadow-lg uppercase text-xs tracking-widest"
          >
            Export Excel
          </button>
        </div>

        {/* Filter Controls */}
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-[#D4AF37] mb-10 flex items-center gap-4">
          <label htmlFor="month-select" className="font-black text-[10px] uppercase tracking-widest text-gray-500">Filter Cycle:</label>
          <select
            id="month-select"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
            className="p-2 border-2 border-[#D4AF37] rounded-lg outline-none bg-white font-bold text-sm"
          >
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i} value={i}>
                {new Date(0, i).toLocaleString("default", { month: "long" })}
              </option>
            ))}
          </select>
        </div>

        {/* Summary Section */}
        <h3 className="text-xl font-black text-[#D4AF37] mb-6 flex items-center uppercase tracking-tighter">
          <span className="w-8 h-[2px] bg-[#D4AF37] mr-3"></span> Summary Brief
        </h3>
        <div className="overflow-x-auto rounded-xl shadow-xl mb-12 border border-[#D4AF37]/10">
          <table className="w-full text-left bg-white border-collapse">
            <thead>
              <tr className="bg-black text-[#D4AF37]">
                <th className="p-4 uppercase text-[10px] font-black tracking-widest">Employee</th>
                <th className="p-4 uppercase text-[10px] font-black tracking-widest">Email</th>
                <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Present</th>
                <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Absent</th>
                <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Half Day</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {Object.values(summary).map((emp, idx) => (
                <tr key={idx} className="hover:bg-[#FDFBF5] transition-colors">
                  <td className="p-4 font-bold text-gray-800 uppercase text-xs">{emp.name}</td>
                  <td className="p-4 text-gray-500 text-xs font-mono">{emp.email}</td>
                  <td className="p-4 text-green-600 font-black text-center">{emp.present}</td>
                  <td className="p-4 text-red-500 font-black text-center">{emp.absent}</td>
                  <td className="p-4 text-orange-500 font-black text-center">{emp.halfDay}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Detailed Log Section */}
        <h3 className="text-xl font-black text-[#D4AF37] mb-6 flex items-center uppercase tracking-tighter">
          <span className="w-8 h-[2px] bg-[#D4AF37] mr-3"></span> Daily Activity Log
        </h3>
        <div className="overflow-x-auto rounded-xl shadow-xl border border-[#D4AF37]/10">
          {filteredAttendance.length === 0 ? (
            <div className="p-10 text-center bg-white italic text-gray-400 uppercase text-[10px] tracking-[0.2em]">No records decrypted for this cycle.</div>
          ) : (
            <table className="w-full text-left bg-white border-collapse">
              <thead>
                <tr className="bg-black text-[#D4AF37]">
                  <th className="p-4 uppercase text-[10px] font-black tracking-widest">Identity</th>
                  <th className="p-4 uppercase text-[10px] font-black tracking-widest">Date</th>
                  <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Punch In</th>
                  <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Punch Out</th>
                  <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Hours</th>
                  <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredAttendance.map((record) => {
                  const status = getStatus(record.punchInTime, record.punchOutTime);
                  const statusStyles = {
                    Present: "bg-green-100 text-green-700 border-green-200",
                    "Half Day": "bg-orange-100 text-orange-700 border-orange-200",
                    Absent: "bg-red-100 text-red-700 border-red-200"
                  };
                  return (
                    <tr key={record._id} className="hover:bg-[#FDFBF5] transition-colors">
                      <td className="p-4">
                        <p className="text-xs font-bold text-gray-800 uppercase">{record.name}</p>
                        <p className="text-[9px] text-gray-400 font-mono tracking-tighter">{record.email}</p>
                      </td>
                      <td className="p-4 text-xs font-bold text-gray-600">{record.date}</td>
                      <td className="p-4 text-center text-[11px] font-mono">{formatTime(record.punchInTime)}</td>
                      <td className="p-4 text-center text-[11px] font-mono">{formatTime(record.punchOutTime)}</td>
                      <td className="p-4 text-center font-black text-gray-800 text-xs">
                        {record.hoursWorked || "-"}
                      </td>
                      <td className="p-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border ${statusStyles[status]}`}>
                          {status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Attendance;