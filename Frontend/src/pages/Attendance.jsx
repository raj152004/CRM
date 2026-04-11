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

//   // Add this helper function at the top or inside the component
//   const getStatus = (loginTime, logoutTime) => {
//     if (!loginTime || !logoutTime) return "Absent";

//     const [inHour, inMin] = loginTime.split(":").map(Number);
//     const [outHour, outMin] = logoutTime.split(":").map(Number);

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
//         setLoading(false);
//         generateSummary(data);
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

//         // Get attendance status from login/logout
//        const label = getStatus(record.loginTime, record.logoutTime);

//         // Update based on actual status
//         if (label === "Present") {
//           temp[key].present += 1;
//         } else if (label === "Half Day") {
//           temp[key].halfDay += 1;
//         } else {
//           temp[key].absent += 1;
//         }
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
//     return `${hour.toString().padStart(2, "0")}:${minute
//       .toString()
//       .padStart(2, "0")} ${ampm}`;
//   };

//   // Excel Logic

//   const downloadAttendanceExcel = () => {
//     if (!filteredAttendance || filteredAttendance.length === 0) return;

//     const currentMonthName = new Date(0, selectedMonth).toLocaleString(
//       "default",
//       { month: "long" }
//     );

//     const worksheetData = filteredAttendance.map((record) => ({
//       Name: record.name,
//       Email: record.email,
//       Date: record.date,
//       "Login Time": formatTime(record.loginTime),
//       "Logout Time": formatTime(record.logoutTime),
//       Status: getStatus(record.loginTime, record.logoutTime),
//     }));

//     const worksheet = XLSX.utils.json_to_sheet(worksheetData);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Attendance");

//     const excelBuffer = XLSX.write(workbook, {
//       bookType: "xlsx",
//       type: "array",
//     });

//     const fileName = `Attendance-${currentMonthName}.xlsx`;
//     const data = new Blob([excelBuffer], {
//       type: "application/octet-stream",
//     });

//     saveAs(data, fileName);
//   };

//   // Filter Logic

//   const filteredAttendance = attendance.filter((record) => {
//     const date = new Date(record.date);
//     return date.getMonth() === selectedMonth;
//   });

//   if (loading) return <p className="loading">Loading attendance...</p>;
//   if (error) return <p className="error">{error}</p>;

//   return (
//     <div className="attendance-container">
//       <h2 className="heading">📅 All Employee Attendance</h2>

//       <div className="attendance-controls">
//         <button onClick={downloadAttendanceExcel} className="download-btn">
//           Download This Month's Attendance (Excel)
//         </button>

//         <div className="month-filter">
//           <label htmlFor="month-select">Filter by Month:</label>
//           <select
//             id="month-select"
//             value={selectedMonth}
//             onChange={(e) => setSelectedMonth(Number(e.target.value))}
//           >
//             {Array.from({ length: 12 }, (_, i) => (
//               <option key={i} value={i}>
//                 {new Date(0, i).toLocaleString("default", { month: "long" })}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Summary Table */}
//       <h3 className="subheading">🧾 Attendance Summary</h3>
//       <table className="attendance-table summary-table">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Email</th>
//             <th>Days Present</th>
//             <th>Days Absent</th>
//             <th>Half Days</th>
//           </tr>
//         </thead>
//         <tbody>
//           {Object.values(summary).map((emp, idx) => (
//             <tr key={idx}>
//               <td>{emp.name}</td>
//               <td>{emp.email}</td>
//               <td>{emp.present}</td>
//               <td>{emp.absent}</td>
//               <td>{emp.HalfDay}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Full Attendance Table */}
//       <h3 className="subheading">📋 Daily Attendance Log</h3>
//       {filteredAttendance.length === 0 ? (
//         <p className="no-records">No attendance records found.</p>
//       ) : (
//         <table className="attendance-table">
//           <thead>
//             <tr>
//               <th>Employee Name</th>
//               <th>Email</th>
//               <th>Date</th>
//               <th>Login Time</th>
//               <th>Logout Time</th>
//               <th>Working Hours</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {console.log(filteredAttendance)}
//             {filteredAttendance.map((record) => (
//               <tr key={record._id}>
//                 <td>{record.name}</td>
//                 <td>{record.email}</td>
//                 <td>{record.date}</td>
//                 <td>{formatTime(record.loginTime)}</td>
//                 <td>{formatTime(record.logoutTime)}</td>
//                 <td>{record.hoursWorked}</td>
//                 <td>
//                   <span
//                     className={`status-badge ${getStatus(
//                       record.loginTime,
//                       record.logoutTime
//                     )
//                       .toLowerCase()
//                       .replace(" ", "-")}`}
//                   >
//                     {getStatus(record.loginTime, record.logoutTime)}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// // export default Attendance;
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

//   const getStatus = (loginTime, logoutTime) => {
//     if (!loginTime || !logoutTime) return "Absent";
//     const [inHour, inMin] = loginTime.split(":").map(Number);
//     const [outHour, outMin] = logoutTime.split(":").map(Number);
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
//         setLoading(false);
//         generateSummary(data);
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
//         const label = getStatus(record.loginTime, record.logoutTime);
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
//       "Login Time": formatTime(record.loginTime),
//       "Logout Time": formatTime(record.logoutTime),
//       Status: getStatus(record.loginTime, record.logoutTime),
//     }));
//     const worksheet = XLSX.utils.json_to_sheet(worksheetData);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Attendance");
//     const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
//     saveAs(new Blob([excelBuffer]), `Attendance-${currentMonthName}.xlsx`);
//   };

//   if (loading) return <div className="flex justify-center p-10 font-bold text-[#D4AF37]">Loading attendance...</div>;
//   if (error) return <div className="p-10 text-red-600">{error}</div>;

//   // Theme Classes
//   const smokeWhite = "bg-[#F5F5F5]";
//   const metallicGold = "text-[#D4AF37]";
//   const goldBg = "bg-[#D4AF37]";
//   const goldBorder = "border-[#D4AF37]";

//   return (
//     <div className={`min-h-screen ${smokeWhite} p-4 md:p-8 font-sans`}>
//       <div className="max-w-7xl mx-auto">
//         <h2 className={`text-3xl font-bold ${metallicGold} mb-8 border-b-2 ${goldBorder} pb-2 uppercase tracking-wide`}>
//           📅 All Employee Attendance
//         </h2>

//         {/* Controls */}
//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 bg-white p-6 rounded-xl shadow-md border-l-4 ${goldBorder}">
//           <button 
//             onClick={downloadAttendanceExcel} 
//             className={`${goldBg} hover:bg-[#AA8C2C] text-white font-bold py-2 px-6 rounded-lg transition-all shadow-lg uppercase text-sm`}
//           >
//             Download
//           </button>

//           <div className="flex items-center gap-3">
//             <label htmlFor="month-select" className="font-bold text-gray-700">Filter by Month:</label>
//             <select
//               id="month-select"
//               value={selectedMonth}
//               onChange={(e) => setSelectedMonth(Number(e.target.value))}
//               className={`p-2 border-2 ${goldBorder} rounded-lg outline-none bg-white font-medium`}
//             >
//               {Array.from({ length: 12 }, (_, i) => (
//                 <option key={i} value={i}>
//                   {new Date(0, i).toLocaleString("default", { month: "long" })}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>

//         {/* Summary Table */}
//         <h3 className={`text-xl font-bold ${metallicGold} mb-4 flex items-center`}>
//           <span className={`w-2 h-6 ${goldBg} mr-2 rounded-sm`}></span>
//           🧾 Attendance Summary
//         </h3>
//         <div className="overflow-x-auto rounded-xl shadow-xl mb-12 border ${goldBorder}">
//           <table className="w-full text-left bg-white border-collapse">
//             <thead>
//               <tr className={`${goldBg} text-white`}>
//                 <th className="p-4 uppercase text-sm tracking-wider">Name</th>
//                 <th className="p-4 uppercase text-sm tracking-wider">Email</th>
//                 <th className="p-4 uppercase text-sm tracking-wider">Present</th>
//                 <th className="p-4 uppercase text-sm tracking-wider">Absent</th>
//                 <th className="p-4 uppercase text-sm tracking-wider">Half Days</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-100">
//               {Object.values(summary).map((emp, idx) => (
//                 <tr key={idx} className="hover:bg-[#FDFBF5] transition-colors">
//                   <td className="p-4 font-semibold text-gray-800">{emp.name}</td>
//                   <td className="p-4 text-gray-600">{emp.email}</td>
//                   <td className="p-4 text-green-600 font-bold">{emp.present}</td>
//                   <td className="p-4 text-red-500 font-bold">{emp.absent}</td>
//                   <td className="p-4 text-orange-500 font-bold">{emp.halfDay}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Log Table */}
//         <h3 className={`text-xl font-bold ${metallicGold} mb-4 flex items-center`}>
//           <span className={`w-2 h-6 ${goldBg} mr-2 rounded-sm`}></span>
//           📋 Daily Attendance Log
//         </h3>
//         <div className="overflow-x-auto rounded-xl shadow-xl border ${goldBorder}">
//           {filteredAttendance.length === 0 ? (
//             <div className="p-10 text-center bg-white italic text-gray-500">No attendance records found for this month.</div>
//           ) : (
//             <table className="w-full text-left bg-white border-collapse">
//               <thead>
//                 <tr className={`${goldBg} text-white`}>
//                   <th className="p-4 uppercase text-sm tracking-wider">Employee</th>
//                   <th className="p-4 uppercase text-sm tracking-wider">Email</th>
//                   <th className="p-4 uppercase text-sm tracking-wider">Date</th>
//                   <th className="p-4 uppercase text-sm tracking-wider">Login</th>
//                   <th className="p-4 uppercase text-sm tracking-wider">Logout</th>
//                   <th className="p-4 uppercase text-sm tracking-wider">Hours</th>
//                   <th className="p-4 uppercase text-sm tracking-wider">Status</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-100">
//                 {filteredAttendance.map((record) => {
//                   const status = getStatus(record.loginTime, record.logoutTime);
//                   const statusColors = {
//                     Present: "bg-green-100 text-green-700 border-green-200",
//                     "Half Day": "bg-orange-100 text-orange-700 border-orange-200",
//                     Absent: "bg-red-100 text-red-700 border-red-200"
//                   };
//                   return (
//                     <tr key={record._id} className="hover:bg-[#FDFBF5] transition-colors">
//                       <td className="p-4 font-medium text-gray-800">{record.name}</td>
//                       <td className="p-4 text-sm text-gray-600">{record.email}</td>
//                       <td className="p-4 text-gray-700">{record.date}</td>
//                       <td className="p-4 text-gray-700 font-mono text-sm">{formatTime(record.loginTime)}</td>
//                       <td className="p-4 text-gray-700 font-mono text-sm">{formatTime(record.logoutTime)}</td>
//                       <td className="p-4 font-semibold text-gray-800">{record.hoursWorked || "-"}</td>
//                       <td className="p-4">
//                         <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusColors[status] || "bg-gray-100"}`}>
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

  // Status calculation logic based on hours worked
  const getStatus = (loginTime, logoutTime) => {
    if (!loginTime || !logoutTime) return "Absent";
    const [inHour, inMin] = loginTime.split(":").map(Number);
    const [outHour, outMin] = logoutTime.split(":").map(Number);
    const inDate = new Date(0, 0, 0, inHour, inMin);
    const outDate = new Date(0, 0, 0, outHour, outMin);
    const diffMs = outDate - inDate;
    const hours = diffMs / (1000 * 60 * 60);

    if (hours >= 7.5) return "Present";
    if (hours >= 4) return "Half Day";
    return "Absent";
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
        const label = getStatus(record.loginTime, record.logoutTime);
        if (label === "Present") temp[key].present += 1;
        else if (label === "Half Day") temp[key].halfDay += 1;
        else temp[key].absent += 1;
      });
      setSummary(temp);
    };

    fetchAttendance();
  }, []);

  const formatTime = (timeStr) => {
    if (!timeStr) return "Not marked";
    const [hourStr, minuteStr] = timeStr.split(":");
    let hour = parseInt(hourStr);
    const minute = parseInt(minuteStr);
    const ampm = hour >= 12 ? "PM" : "AM";
    hour = hour % 12 || 12;
    return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")} ${ampm}`;
  };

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
      "Login Time": formatTime(record.loginTime),
      "Logout Time": formatTime(record.logoutTime),
      Status: getStatus(record.loginTime, record.logoutTime),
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
                  const status = getStatus(record.loginTime, record.logoutTime);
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
                      <td className="p-4 text-center text-[11px] font-mono">{formatTime(record.loginTime)}</td>
                      <td className="p-4 text-center text-[11px] font-mono">{formatTime(record.logoutTime)}</td>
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