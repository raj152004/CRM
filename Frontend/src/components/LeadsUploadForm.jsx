// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import * as XLSX from "xlsx";
// import { io } from "socket.io-client";
// import socket from "../soket_io"; 

// const LeadUploadForm = ({ onLeadAdded }) => {
//   const [lead, setLead] = useState({
//     roCode: "",
//     name: "",
//     address: "",
//     state: "",
//     contact: "",
//   });

//   const [assignedTo, setAssignedTo] = useState("");
//   const [salesEmployees, setSalesEmployees] = useState([]);
//   const [excelFile, setExcelFile] = useState(null);

//   useEffect(() => {
//     const fetchSalesEmployees = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const res = await axios.get("/api/employees/sales-employees", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setSalesEmployees(res.data);
//       } catch (error) {
//         console.error("Error fetching sales employees:", error);
//         toast.error("Failed to load sales employees");
//       }
//     };

//     fetchSalesEmployees();
//   }, []);

//   const handleChange = (e) => {
//     setLead({ ...lead, [e.target.name]: e.target.value });
//   };

//   const handleFileChange = (e) => {
//     setExcelFile(e.target.files[0]);
//   };

//   const handleExcelUpload = async () => {
//     if (!assignedTo) return toast.error("Please select a sales employee.");
//     if (!excelFile) return toast.error("Please select an Excel file.");

//     const formData = new FormData();
//     formData.append("excelFile", excelFile);
//     formData.append("assignedTo", assignedTo);

//     try {
//       const token = localStorage.getItem("token");
//       await axios.post("/api/lead/upload-excel", formData, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       toast.success("Excel uploaded successfully!");
//       socket.emit("send_notification", {
//         receiverId: assignedTo,
//         message: `You have been assigned new leads via Excel upload.`,
//         type: "lead",
//       });
//       setExcelFile(null);
//     } catch (err) {
//       console.error("Error uploading Excel file:", err);
//       toast.error("Failed to upload Excel file.");
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!assignedTo) return toast.error("Please select a sales employee.");

//     try {
//       const token = localStorage.getItem("token");
//       const res = await axios.post(
//         "/api/lead",
//         {
//           ...lead,
//           assignedTo,
//           source: "manual",
//         },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       toast.success("Manual lead uploaded!");

//       //FIXED NOTIFICATION
//       socket.emit("send_notification", {
//         receiverId: assignedTo,
//         message: `You have been assigned a new lead: ${lead.name}`,
//         type: "lead",
//       });

//       onLeadAdded(res.data);
//       setLead({ roCode: "", name: "", address: "", state: "", contact: "" });
//     } catch (error) {
//       console.error("Error uploading manual lead:", error);
//       toast.error("Failed to upload lead.");
//     }
//   };

//   return (
//     <form className="form-container" onSubmit={handleSubmit}>
//       <h2>Upload New Lead</h2>

//       <div className="form-group">
//         <label>Assign to Sales Employee</label>
//         <select
//           value={assignedTo}
//           onChange={(e) => setAssignedTo(e.target.value)}
//           required
//         >
//           <option value="">Select Sales Employee</option>
//           {salesEmployees.map((emp) => (
//             <option key={emp._id} value={emp.email}>
//               {emp.name} ({emp.email})
//             </option>
//           ))}
//         </select>
//       </div>

//       <hr />

//       <h3>Manual Lead Entry</h3>

//       <div className="form-group">
//         <label>RO Code</label>
//         <input
//           name="roCode"
//           value={lead.roCode}
//           onChange={handleChange}
//           required
//         />
//       </div>

//       <div className="form-group">
//         <label>Name</label>
//         <input name="name" value={lead.name} onChange={handleChange} required />
//       </div>

//       <div className="form-group">
//         <label>Contact</label>
//         <input
//           name="contact"
//           value={lead.contact}
//           onChange={handleChange}
//           required
//         />
//       </div>

//       <div className="form-group">
//         <label>Address</label>
//         <input
//           name="address"
//           value={lead.address}
//           onChange={handleChange}
//           required
//         />
//       </div>

//       <div className="form-group">
//         <label>State</label>
//         <input
//           name="state"
//           value={lead.state}
//           onChange={handleChange}
//           required
//         />
//       </div>

//       <button type="submit" className="submit-btn">
//         Upload Manual Lead
//       </button>

//       <hr />

//       <h3>Bulk Upload via Excel</h3>
//       <input type="file" accept=".xlsx, .xls" onChange={handleFileChange} />
//       <button type="button" onClick={handleExcelUpload}>
//         Upload Excel
//       </button>
//     </form>
//   );
// };

// export default LeadUploadForm;
import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import * as XLSX from "xlsx";
import socket from "../soket_io";

const LeadUploadForm = ({ onLeadAdded }) => {
  const [lead, setLead] = useState({
    roCode: "",
    name: "",
    address: "",
    state: "",
    contact: "",
  });

  const [assignedTo, setAssignedTo] = useState("");
  const [salesEmployees, setSalesEmployees] = useState([]);
  const [excelFile, setExcelFile] = useState(null);

  useEffect(() => {
    const fetchSalesEmployees = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("/api/employees/sales-employees", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSalesEmployees(res.data);
      } catch (error) {
        console.error("Error fetching sales employees:", error);
        toast.error("Failed to load sales employees");
      }
    };

    fetchSalesEmployees();
  }, []);

  const handleChange = (e) => {
    setLead({ ...lead, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setExcelFile(e.target.files[0]);
  };

  const handleExcelUpload = async () => {
    if (!assignedTo) return toast.error("Please select a sales employee.");
    if (!excelFile) return toast.error("Please select an Excel file.");

    const formData = new FormData();
    formData.append("excelFile", excelFile);
    formData.append("assignedTo", assignedTo);

    try {
      const token = localStorage.getItem("token");
      await axios.post("/api/lead/upload-excel", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Excel uploaded successfully!");
      socket.emit("send_notification", {
        receiverId: assignedTo,
        message: `You have been assigned new leads via Excel upload.`,
        type: "lead",
      });
      setExcelFile(null);
    } catch (err) {
      console.error("Error uploading Excel file:", err);
      toast.error("Failed to upload Excel file.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!assignedTo) return toast.error("Please select a sales employee.");

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "/api/lead",
        {
          ...lead,
          assignedTo,
          source: "manual",
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success("Manual lead uploaded!");

      socket.emit("send_notification", {
        receiverId: assignedTo,
        message: `You have been assigned a new lead: ${lead.name}`,
        type: "lead",
      });

      onLeadAdded(res.data);
      setLead({ roCode: "", name: "", address: "", state: "", contact: "" });
    } catch (error) {
      console.error("Error uploading manual lead:", error);
      toast.error("Failed to upload lead.");
    }
  };

  // Theme Constants
  const metallicGold = "text-[#D4AF37]";
  const goldBg = "bg-[#D4AF37]";
  const goldBorder = "border-[#D4AF37]";
  const smokeWhite = "bg-[#F5F5F5]";

  return (
    <div className={`${smokeWhite} min-h-screen p-4 md:p-8 flex justify-center`}>
      <form 
        className={`w-full max-w-2xl bg-white rounded-xl shadow-xl border-t-4 ${goldBorder} p-6 md:p-10`} 
        onSubmit={handleSubmit}
      >
        <h2 className={`text-2xl md:text-3xl font-bold ${metallicGold} mb-6 text-center uppercase tracking-tight`}>
          Upload New Lead
        </h2>

        {/* Assignment Section */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
            Assign to Sales Employee
          </label>
          <select
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
            required
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-[#D4AF37] outline-none transition-all"
          >
            <option value="">Select Sales Employee</option>
            {salesEmployees.map((emp) => (
              <option key={emp._id} value={emp.email}>
                {emp.name} ({emp.email})
              </option>
            ))}
          </select>
        </div>

        <hr className={`my-8 ${goldBorder} opacity-30`} />

        {/* Manual Entry Section */}
        <h3 className={`text-xl font-semibold ${metallicGold} mb-6 flex items-center`}>
          <span className={`w-8 h-1 ${goldBg} mr-3`}></span>
          Manual Lead Entry
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase">RO Code</label>
            <input
              name="roCode"
              value={lead.roCode}
              onChange={handleChange}
              required
              placeholder="Enter RO Code"
              className="w-full p-3 border rounded-lg focus:border-[#D4AF37] outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase">Name</label>
            <input 
              name="name" 
              value={lead.name} 
              onChange={handleChange} 
              required 
              placeholder="Lead Name"
              className="w-full p-3 border rounded-lg focus:border-[#D4AF37] outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase">Contact</label>
            <input
              name="contact"
              value={lead.contact}
              onChange={handleChange}
              required
              placeholder="Contact Number"
              className="w-full p-3 border rounded-lg focus:border-[#D4AF37] outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase">State</label>
            <input
              name="state"
              value={lead.state}
              onChange={handleChange}
              required
              placeholder="State"
              className="w-full p-3 border rounded-lg focus:border-[#D4AF37] outline-none"
            />
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase">Address</label>
            <input
              name="address"
              value={lead.address}
              onChange={handleChange}
              required
              placeholder="Full Address"
              className="w-full p-3 border rounded-lg focus:border-[#D4AF37] outline-none"
            />
          </div>
        </div>

        <button 
          type="submit" 
          className={`w-full mt-8 ${goldBg} hover:bg-[#AA8C2C] text-white font-bold py-3 rounded-lg shadow-lg transform active:scale-95 transition-all uppercase tracking-widest`}
        >
          Upload
        </button>

        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-300"></span></div>
          <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500 font-bold uppercase">OR</span></div>
        </div>

        {/* Bulk Upload Section */}
        <h3 className={`text-xl font-semibold ${metallicGold} mb-6 flex items-center`}>
          <span className={`w-8 h-1 ${goldBg} mr-3`}></span>
          Bulk Upload via Excel
        </h3>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <input 
            type="file" 
            accept=".xlsx, .xls" 
            onChange={handleFileChange} 
            className="w-full file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#F5F5F5] file:text-[#D4AF37] hover:file:bg-[#ececec] transition-all cursor-pointer border p-2 rounded-lg"
          />
          <button 
            type="button" 
            onClick={handleExcelUpload}
            className={`w-full sm:w-auto px-8 py-3 border-2 ${goldBorder} ${metallicGold} font-bold rounded-lg hover:bg-[#D4AF37] hover:text-white transition-all transform active:scale-95 uppercase text-sm tracking-tighter`}
          >
            Upload
          </button>
        </div>
      </form>
    </div>
  );
};

export default LeadUploadForm;