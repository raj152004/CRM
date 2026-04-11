// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { format } from "date-fns";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";
// import { getISOWeek } from "date-fns";
// import moment from "moment";

// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { subDays, isWithinInterval, parseISO } from "date-fns";
// import { useRef } from "react";
// import { useOutsideClick } from "/hook/useOutsideClick";
// import ReportModal from "../components/ReportModal";

// const safeFormatDate = (dateStr, formatStr = "yyyy-MM-dd") => {
//   const parsed = new Date(dateStr);
//   return isNaN(parsed) ? "-" : format(parsed, formatStr);
// };

// const AdminDailyReport = () => {
//   const [reports, setReports] = useState([]);
//   const [reportType, setReportType] = useState("daily");
//   const [selectedDate, setSelectedDate] = useState("");
//   const [selectedDept, setSelectedDept] = useState("All");
//   const [selectedRole, setSelectedRole] = useState("All");
//   const [showModal, setShowModal] = useState(false);
//   const [selectedEmployee, setSelectedEmployee] = useState(null);
//   const [hoverDate, setHoverDate] = useState(null);

//   const [allDepartments, setAllDepartments] = useState([]);
//   const [allRoles, setAllRoles] = useState([]);

//   const getWeekRange = (dateStr) => {
//     const date = new Date(dateStr);
//     const from = new Date(date);
//     from.setDate(date.getDate() - 6); // 6 days back

//     return {
//       from: format(from, "yyyy-MM-dd"), // 7-day start
//       to: format(date, "yyyy-MM-dd"), // Selected date
//     };
//   };

//   const fetchReports = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       let url = "";

//       if (reportType === "daily") {
//         url = `http://localhost:5000/api/report/daily`;
//       } else if (reportType === "weekly" && selectedDate) {
//         const { from, to } = getWeekRange(selectedDate);
//         url = `http://localhost:5000/api/report/weekly?from=${from}&to=${to}`;
//       } else if (reportType === "monthly" && selectedDate) {
//         const date = new Date(selectedDate);
//         const year = date.getFullYear();
//         const month = String(date.getMonth() + 1).padStart(2, "0");
//         url = `http://localhost:5000/api/report/monthly?month=${selectedDate}`;
//       }

//       const res = await axios.get(url, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       //Handle nested data structure
//       let responseData = res.data;
//       if (responseData.data && Array.isArray(responseData.data)) {
//         responseData = responseData.data;
//       }

//       if (!Array.isArray(responseData)) {
//         console.error("Invalid data format from API:", res.data);
//         setReports([]);
//         return;
//       }

//       setReports(responseData);

//       const departments = [...new Set(responseData.map((r) => r.department))];
//       const roles = [...new Set(responseData.map((r) => r.role))];
//       setAllDepartments(departments);
//       setAllRoles(roles);

//       if (!departments.includes(selectedDept)) setSelectedDept("All");
//       if (!roles.includes(selectedRole)) setSelectedRole("All");
//     } catch (error) {
//       console.error("Error fetching reports:", error);
//       setReports([]); // fallback to empty array to avoid crash
//     }
//   };

//   // Set initial selectedDate based on reportType
//   useEffect(() => {
//     if (
//       (reportType === "weekly" || reportType === "monthly") &&
//       !selectedDate
//     ) {
//       setSelectedDate(format(new Date(), "yyyy-MM-dd"));
//     }
//   }, [reportType]);

//   // Fetch data when reportType or selectedDate changes
//   useEffect(() => {
//     if (reportType === "daily" || (reportType !== "daily" && selectedDate)) {
//       fetchReports();
//     }
//   }, [reportType, selectedDate]);

//   const filteredReports = Array.isArray(reports)
//     ? reports.filter((report) => {
//         return (
//           (selectedDept === "All" || report.department === selectedDept) &&
//           (selectedRole === "All" || report.role === selectedRole)
//         );
//       })
//     : [];

//   const exportToExcel = () => {
//     const dataToExport = filteredReports.map((report) => ({
//       Name: report.name,
//       Email: report.email,
//       Department: report.department,
//       Role: report.role,
//       Date:
//         reportType === "daily"
//           ? safeFormatDate(report.date)
//           : selectedDate || "-",
//       Attendance:
//         reportType === "daily"
//           ? report.status || "-"
//           : `P: ${report.present} | H: ${report.halfDay} | A: ${report.absent}`,
//       Report:
//         reportType === "daily"
//           ? report.report || "-"
//           : report.reports !== undefined
//           ? report.reports
//           : "-",
//     }));

//     const worksheet = XLSX.utils.json_to_sheet(dataToExport);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Reports");

//     const excelBuffer = XLSX.write(workbook, {
//       bookType: "xlsx",
//       type: "array",
//     });

//     const fileName = `Admin_Report_${reportType}_${safeFormatDate(
//       selectedDate || new Date()
//     )}.xlsx`;

//     saveAs(
//       new Blob([excelBuffer], { type: "application/octet-stream" }),
//       fileName
//     );
//   };

//   const handleViewReports = (employee) => {
//     setSelectedEmployee(employee);
//     setShowModal(true);
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setSelectedEmployee(null);
//   };

//   const handleReportTypeChange = (e) => {
//     const type = e.target.value;
//     setReportType(type);

//     // Always reset date only if switching to daily
//     if (type === "daily") {
//       setSelectedDate("");
//     } else {
//       setSelectedDate(format(new Date(), "yyyy-MM-dd")); // today's date as default
//     }
//   };

//   const dropdownRef = useRef();
//   useOutsideClick(dropdownRef, () => setShowModal(false));

//   return (
//     <div className="admin-daily-report">
//       {showModal && selectedEmployee && (
//         <ReportModal employee={selectedEmployee} onClose={closeModal} />
//       )}
//       <h2>Admin Daily Report</h2>

//       {/* Report Type Selection */}
//       <div>
//         <label>
//           <input
//             type="radio"
//             value="daily"
//             checked={reportType === "daily"}
//             onChange={handleReportTypeChange}
//           />
//           Daily
//         </label>
//         <label>
//           <input
//             type="radio"
//             value="weekly"
//             checked={reportType === "weekly"}
//             onChange={handleReportTypeChange}
//           />
//           Weekly
//         </label>
//         <label>
//           <input
//             type="radio"
//             value="monthly"
//             checked={reportType === "monthly"}
//             onChange={handleReportTypeChange}
//           />
//           Monthly
//         </label>
//       </div>

//       {/* Weekly Date Picker */}
//       {reportType === "weekly" && (
//         <div style={{ position: "relative", display: "inline-block" }}>
//           <label>Select Week:</label>
//           <button
//             onClick={() => setShowModal((prev) => !prev)}
//             style={{
//               padding: "8px 12px",
//               marginLeft: "10px",
//               backgroundColor: "#007bff",
//               color: "#fff",
//               border: "none",
//               borderRadius: "4px",
//               cursor: "pointer",
//             }}
//           >
//             {selectedDate
//               ? `Week ending ${format(new Date(selectedDate), "dd MMM yyyy")}`
//               : "Choose Week"}
//           </button>

//           {showModal && (
//             <div
//               ref={dropdownRef}
//               style={{
//                 position: "absolute",
//                 top: "100%",
//                 left: 0,
//                 zIndex: 10,
//                 backgroundColor: "#fff",
//                 border: "1px solid #ccc",
//                 boxShadow: "0 0 10px rgba(0,0,0,0.2)",
//                 padding: "10px",
//                 borderRadius: "6px",
//               }}
//             >
//               <DatePicker
//                 inline
//                 selected={selectedDate ? new Date(selectedDate) : null}
//                 onChange={(date) => {
//                   setSelectedDate(format(date, "yyyy-MM-dd"));
//                   setShowModal(false);
//                 }}
//                 onDayMouseEnter={(date) => setHoverDate(date)}
//                 maxDate={new Date()}
//                 dayClassName={(date) =>
//                   hoverDate &&
//                   isWithinInterval(date, {
//                     start: subDays(hoverDate, 6),
//                     end: hoverDate,
//                   })
//                     ? "highlighted"
//                     : undefined
//                 }
//               />
//               <p style={{ fontSize: "12px", marginTop: "4px" }}>
//                 Hover to preview 7 days ending on the date.
//               </p>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Monthly Month Selector as Dropdown */}
//       {reportType === "monthly" && (
//         <div
//           style={{ position: "relative", display: "inline-block" }}
//           ref={dropdownRef}
//         >
//           <label>Select Month:</label>
//           <button
//             onClick={() => setShowModal((prev) => !prev)}
//             style={{
//               padding: "8px 12px",
//               marginLeft: "10px",
//               backgroundColor: "#28a745",
//               color: "#fff",
//               border: "none",
//               borderRadius: "4px",
//               cursor: "pointer",
//             }}
//           >
//             {selectedDate
//               ? format(new Date(selectedDate), "MMMM yyyy")
//               : "Choose Month"}
//           </button>

//           {showModal && (
//             <div
//               style={{
//                 position: "absolute",
//                 top: "100%",
//                 left: 0,
//                 zIndex: 10,
//                 backgroundColor: "#fff",
//                 border: "1px solid #ccc",
//                 boxShadow: "0 0 10px rgba(0,0,0,0.2)",
//                 padding: "10px",
//                 borderRadius: "6px",
//               }}
//             >
//               <DatePicker
//                 selected={selectedDate ? new Date(selectedDate) : null}
//                 onChange={(date) => {
//                   setSelectedDate(format(date, "yyyy-MM-01")); // Set start of selected month
//                   setShowModal(false);
//                 }}
//                 dateFormat="MMMM yyyy"
//                 showMonthYearPicker
//                 maxDate={new Date()}
//                 inline
//               />
//             </div>
//           )}
//         </div>
//       )}

//       {/* Department and Role Filters */}
//       <div>
//         <label>Department:</label>
//         <select
//           value={selectedDept}
//           onChange={(e) => setSelectedDept(e.target.value)}
//         >
//           <option value="All">All Departments</option>
//           {allDepartments.map((dept, i) => (
//             <option key={i} value={dept}>
//               {dept}
//             </option>
//           ))}
//         </select>

//         <label>Role:</label>
//         <select
//           value={selectedRole}
//           onChange={(e) => setSelectedRole(e.target.value)}
//         >
//           <option value="All">All Roles</option>
//           {allRoles.map((role, i) => (
//             <option key={i} value={role}>
//               {role}
//             </option>
//           ))}
//         </select>
//       </div>

//       {filteredReports.length > 0 && (
//         <button onClick={exportToExcel} className="download-btn">
//           Download Excel
//         </button>
//       )}

//       {/* Report Table */}
//       <table>
//         <thead>
//           <tr>
//             <th>Employee</th>
//             <th>Email</th>
//             <th>Department</th>
//             <th>Role</th>
//             <th>Date</th>
//             <th>Attendance</th>
//             <th>Report</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {filteredReports.length > 0 ? (
//             filteredReports.map((report, i) => (
//               <tr key={i}>
//                 {console.log(report)}
//                 <td>{report.name}</td>
//                 <td>{report.email}</td>
//                 <td>{report.department}</td>
//                 <td>{report.role}</td>
//                 <td>
//                   {reportType === "daily" && (report.hoursWorked)}
//                   {reportType === "weekly" &&
//                     (() => {
//                       const { from, to } = getWeekRange(selectedDate);
//                       return `${from} to ${to}`;
//                     })()}
//                   {reportType === "monthly" &&
//                     format(new Date(selectedDate), "MMMM yyyy")}
//                 </td>
//                 <td>
//                   {reportType === "daily"
//                     ? report.status || "-"
//                     : `P: ${report.present} | H: ${report.halfDay} | A: ${report.absent}`}
//                 </td>
//                 <td>
//                   {reportType === "daily"
//                     ? report.report || "-"
//                     : report.reports !== undefined
//                     ? report.reports
//                     : "-"}
//                 </td>
//                 <td>
//                   <button onClick={() => handleViewReports(report)}>
//                     View Report
//                   </button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="7">No reports found.</td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default AdminDailyReport;
import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { format, subDays, isWithinInterval } from "date-fns";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useOutsideClick } from "/hook/useOutsideClick";
import ReportModal from "../components/ReportModal";

const safeFormatDate = (dateStr, formatStr = "yyyy-MM-dd") => {
  const parsed = new Date(dateStr);
  return isNaN(parsed) ? "-" : format(parsed, formatStr);
};

const AdminDailyReport = () => {
  const [reports, setReports] = useState([]);
  const [reportType, setReportType] = useState("daily");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedRole, setSelectedRole] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);

  const [allDepartments, setAllDepartments] = useState([]);
  const [allRoles, setAllRoles] = useState([]);

  const getWeekRange = (dateStr) => {
    const date = new Date(dateStr);
    const from = new Date(date);
    from.setDate(date.getDate() - 6);
    return {
      from: format(from, "yyyy-MM-dd"),
      to: format(date, "yyyy-MM-dd"),
    };
  };

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem("token");
      let url = "";
      if (reportType === "daily") {
        url = `http://localhost:5000/api/report/daily`;
      } else if (reportType === "weekly" && selectedDate) {
        const { from, to } = getWeekRange(selectedDate);
        url = `http://localhost:5000/api/report/weekly?from=${from}&to=${to}`;
      } else if (reportType === "monthly" && selectedDate) {
        url = `http://localhost:5000/api/report/monthly?month=${selectedDate}`;
      }

      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      let responseData = res.data.data || res.data;
      if (!Array.isArray(responseData)) responseData = [];

      setReports(responseData);
      setAllDepartments([...new Set(responseData.map((r) => r.department))]);
      setAllRoles([...new Set(responseData.map((r) => r.role))]);
    } catch (error) {
      console.error("Error fetching reports:", error);
      setReports([]);
    }
  };

  useEffect(() => {
    if ((reportType === "weekly" || reportType === "monthly") && !selectedDate) {
      setSelectedDate(format(new Date(), "yyyy-MM-dd"));
    }
  }, [reportType]);

  useEffect(() => {
    if (reportType === "daily" || (reportType !== "daily" && selectedDate)) {
      fetchReports();
    }
  }, [reportType, selectedDate]);

  const filteredReports = reports.filter((report) => {
    return (
      (selectedDept === "All" || report.department === selectedDept) &&
      (selectedRole === "All" || report.role === selectedRole)
    );
  });

  const exportToExcel = () => {
    const dataToExport = filteredReports.map((report) => ({
      Name: report.name,
      Email: report.email,
      Department: report.department,
      Role: report.role,
      Date: reportType === "daily" ? safeFormatDate(report.date) : selectedDate || "-",
      Attendance: reportType === "daily" ? report.status : `P: ${report.present} | H: ${report.halfDay} | A: ${report.absent}`,
      Report: reportType === "daily" ? report.report : report.reports || "-",
    }));
    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Reports");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    saveAs(new Blob([excelBuffer]), `Admin_Report_${reportType}.xlsx`);
  };

  const dropdownRef = useRef();
  useOutsideClick(dropdownRef, () => setShowModal(false));

  // --- Theme Constants ---
  const smokeWhite = "bg-[#F5F5F5]";
  const metallicGold = "text-[#D4AF37]";
  const goldBorder = "border-[#D4AF37]";
  const goldBg = "bg-[#D4AF37]";

  return (
    <div className={`${smokeWhite} p-6 rounded-xl shadow-lg border-t-4 ${goldBorder} min-h-screen text-gray-800`}>
      {showModal && selectedEmployee && (
        <ReportModal employee={selectedEmployee} onClose={() => setShowModal(false)} />
      )}

      <h2 className={`text-3xl font-bold ${metallicGold} mb-6 uppercase tracking-wider border-b-2 ${goldBorder} pb-2`}>
        Admin Daily Report
      </h2>

      {/* Filters Section */}
      <div className="flex flex-wrap gap-6 mb-8 items-center bg-white p-4 rounded-lg shadow-sm border ${goldBorder}/20">
        <div className="flex gap-4">
          {["daily", "weekly", "monthly"].map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer font-semibold capitalize">
              <input
                type="radio"
                value={type}
                checked={reportType === type}
                onChange={(e) => {
                  setReportType(e.target.value);
                  if (e.target.value === "daily") setSelectedDate("");
                  else setSelectedDate(format(new Date(), "yyyy-MM-dd"));
                }}
                className="w-4 h-4 accent-[#D4AF37]"
              />
              {type}
            </label>
          ))}
        </div>

        {/* Dynamic Date Pickers */}
        {reportType !== "daily" && (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowModal(!showModal)}
              className={`px-4 py-2 border-2 ${goldBorder} ${metallicGold} rounded-md font-bold hover:bg-[#D4AF37] hover:text-white transition-all`}
            >
              {reportType === "weekly"
                ? selectedDate ? `Week ending ${format(new Date(selectedDate), "dd MMM")}` : "Select Week"
                : selectedDate ? format(new Date(selectedDate), "MMMM yyyy") : "Select Month"}
            </button>
            {showModal && (
              <div className="absolute top-12 left-0 z-50 bg-white p-2 shadow-2xl rounded-lg border ${goldBorder}">
                <DatePicker
                  inline
                  selected={selectedDate ? new Date(selectedDate) : null}
                  onChange={(date) => {
                    setSelectedDate(format(date, reportType === "monthly" ? "yyyy-MM-01" : "yyyy-MM-dd"));
                    setShowModal(false);
                  }}
                  showMonthYearPicker={reportType === "monthly"}
                  maxDate={new Date()}
                />
              </div>
            )}
          </div>
        )}

        {/* Dropdowns */}
        <div className="flex gap-4">
          <select
            className="p-2 border rounded-md focus:ring-2 focus:ring-[#D4AF37] outline-none"
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
          >
            <option value="All">All Departments</option>
            {allDepartments.map((d, i) => <option key={i} value={d}>{d}</option>)}
          </select>
          <select
            className="p-2 border rounded-md focus:ring-2 focus:ring-[#D4AF37] outline-none"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
          >
            <option value="All">All Roles</option>
            {allRoles.map((r, i) => <option key={i} value={r}>{r}</option>)}
          </select>
        </div>

        {filteredReports.length > 0 && (
          <button onClick={exportToExcel} className={`${goldBg} text-white px-6 py-2 rounded-md font-bold hover:bg-[#AA8C2C] transition-colors shadow-md ml-auto`}>
            Download Excel
          </button>
        )}
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="w-full text-left bg-white">
          <thead>
            <tr className={`${goldBg} text-white`}>
              <th className="p-4">Employee</th>
              <th className="p-4">Email</th>
              <th className="p-4">Department</th>
              <th className="p-4">Role</th>
              <th className="p-4">Date/Hours</th>
              <th className="p-4">Attendance</th>
              <th className="p-4">Report</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.length > 0 ? (
              filteredReports.map((report, i) => (
                <tr key={i} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium">{report.name}</td>
                  <td className="p-4 text-sm">{report.email}</td>
                  <td className="p-4">{report.department}</td>
                  <td className="p-4">{report.role}</td>
                  <td className="p-4">
                    {reportType === "daily" ? report.hoursWorked : 
                     reportType === "weekly" ? `${getWeekRange(selectedDate).from} - ${getWeekRange(selectedDate).to}` :
                     format(new Date(selectedDate), "MMMM yyyy")}
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${report.status === 'Present' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                      {reportType === "daily" ? report.status : `P:${report.present} H:${report.halfDay} A:${report.absent}`}
                    </span>
                  </td>
                  <td className="p-4 truncate max-w-37.5">{reportType === "daily" ? report.report : report.reports || "-"}</td>
                  <td className="p-4 text-center">
                    <button 
                      onClick={() => { setSelectedEmployee(report); setShowModal(true); }}
                      className={`text-sm font-bold ${metallicGold} hover:underline underline-offset-4`}
                    >
                      View Report
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="p-10 text-center text-gray-500 italic">No reports found for the selected filters.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDailyReport;