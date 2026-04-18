// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";
// // FollowUp.jsx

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

//   // ✅ Fetch Sales Employees
//   useEffect(() => {
//     const fetchSalesEmployees = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const res = await axios.get("/api/employees/sales-employees", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setSalesEmployees(res.data);
//       } catch (error) {
//         toast.error("Failed to load employees");
//       }
//     };

//     fetchSalesEmployees();
//   }, []);

//   // handlers
//   const handleChange = (e) => {
//     setLead({ ...lead, [e.target.name]: e.target.value });
//   };

//   const handleFileChange = (e) => {
//     setExcelFile(e.target.files[0]);
//   };

//   // ✅ Excel Upload (NO SOCKET)
//   const handleExcelUpload = async () => {
//     if (!assignedTo) return toast.error("Select employee");
//     if (!excelFile) return toast.error("Select Excel file");

//     const formData = new FormData();
//     formData.append("excelFile", excelFile);
//     formData.append("assignedTo", assignedTo);

//     try {
//       const token = localStorage.getItem("token");
//     await axios.post("/api/lead/upload-excel", formData, {
//   headers: {
//     Authorization: `Bearer ${token}`,
//   },
// });

//       toast.success("Excel uploaded successfully");
//       setExcelFile(null);
//     } catch (err) {
//   console.log(err.response?.data); 
//   toast.error(err.response?.data?.error || "Upload failed");
// }
//   };

  
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!assignedTo) return toast.error("Select employee");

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

//       toast.success("Lead added");

//       onLeadAdded && onLeadAdded(res.data);

//       setLead({
//         roCode: "",
//         name: "",
//         address: "",
//         state: "",
//         contact: "",
//       });
//     } catch (error) {
//       toast.error("Failed to upload");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#F5F5F5] p-4 md:p-8">
//       <div className="max-w-[900px] mx-auto bg-white shadow-xl rounded-xl border border-[#D4AF37]/20 p-6">

//         {/* HEADER */}
//         <div className="mb-6 border-b-2 border-[#D4AF37] pb-3">
//           <h2 className="text-2xl font-black text-gray-800 uppercase italic">
//             Upload <span className="text-[#D4AF37]">Leads</span>
//           </h2>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-6">

//           {/* ASSIGN */}
//           <div>
//             <label className="text-xs font-bold text-gray-600">
//               Assign Employee
//             </label>
//             <select
//               value={assignedTo}
//               onChange={(e) => setAssignedTo(e.target.value)}
//               className="w-full border p-2 rounded mt-1 text-sm"
//               required
//             >
//               <option value="">Select</option>
//               {salesEmployees.map((emp) => (
//                 <option key={emp._id} value={emp._id}>
//                   {emp.name} ({emp.email})
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* MANUAL */}
//           <div className="border-t pt-4">
//             <h3 className="text-sm font-black text-[#D4AF37] mb-3 uppercase">
//               Manual Entry
//             </h3>

//             <div className="grid md:grid-cols-2 gap-4">
//               <input
//                 name="roCode"
//                 placeholder="RO Code"
//                 value={lead.roCode}
//                 onChange={handleChange}
//                 className="border p-2 rounded text-sm"
//                 required
//               />

//               <input
//                 name="name"
//                 placeholder="Name"
//                 value={lead.name}
//                 onChange={handleChange}
//                 className="border p-2 rounded text-sm"
//                 required
//               />

//               <input
//                 name="contact"
//                 placeholder="Contact"
//                 value={lead.contact}
//                 onChange={handleChange}
//                 className="border p-2 rounded text-sm"
//                 required
//               />

//               <input
//                 name="state"
//                 placeholder="State"
//                 value={lead.state}
//                 onChange={handleChange}
//                 className="border p-2 rounded text-sm"
//                 required
//               />

//               <input
//                 name="address"
//                 placeholder="Address"
//                 value={lead.address}
//                 onChange={handleChange}
//                 className="border p-2 rounded text-sm md:col-span-2"
//                 required
//               />
//             </div>

//             <button
//               type="submit"
//               className="mt-4 bg-[#D4AF37] text-white px-5 py-2 rounded text-xs font-bold uppercase"
//             >
//               Add Lead
//             </button>
//           </div>

//           {/* EXCEL */}
//           <div className="border-t pt-4">
//             <h3 className="text-sm font-black text-[#D4AF37] mb-3 uppercase">
//               Bulk Upload
//             </h3>

//             <input type="file" onChange={handleFileChange} />

//             <button
//               type="button"
//               onClick={handleExcelUpload}
//               className="ml-3 bg-black text-[#D4AF37] px-4 py-2 rounded text-xs font-bold"
//             >
//               Upload Excel
//             </button>
//           </div>

//         </form>
//       </div>
//     </div>
//   );
// };

// export default LeadUploadForm;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { 
  FaGasPump, FaUser, FaMapMarkerAlt, FaGlobe, FaPhoneAlt, 
  FaUserTie, FaCloudUploadAlt, FaFileExcel, FaPlusCircle, FaCity 
} from "react-icons/fa";

const LeadUploadForm = ({ onLeadAdded }) => {
  const [lead, setLead] = useState({
    petrolPumpName: "",
    name: "",
    address: "",
    district: "",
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
        toast.error("Failed to load employees");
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
    if (!assignedTo) return toast.error("Select employee first");
    if (!excelFile) return toast.error("Select Excel file");

    const formData = new FormData();
    formData.append("excelFile", excelFile);
    formData.append("assignedTo", assignedTo);

    try {
      const token = localStorage.getItem("token");
      await axios.post("/api/lead/upload-excel", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Bulk Leads Dispatched Successfully");
      setExcelFile(null);
    } catch (err) {
      toast.error(err.response?.data?.error || "Upload failed");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!assignedTo) return toast.error("Assign an employee");

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "/api/lead",
        { ...lead, assignedTo, source: "manual" },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Individual Lead Registered");
      onLeadAdded && onLeadAdded(res.data);
      setLead({ petrolPumpName: "", name: "", address: "", district: "", state: "", contact: "" });
    } catch (error) {
      toast.error("Failed to add lead");
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F4F7] p-4 md:p-10 font-sans text-gray-800 text-left">
      <div className="max-w-5xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="mb-10 border-l-4 border-[#D4AF37] pl-6 py-2">
          <h2 className="text-3xl md:text-4xl font-black italic tracking-tighter uppercase leading-none">
            Lead <span className="text-[#D4AF37]">Acquisition</span>
          </h2>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.5em] mt-2 italic">Official Injection Terminal</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: ASSIGNMENT & BULK */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-white relative overflow-hidden">
              <h3 className="text-[10px] font-black text-[#D4AF37] uppercase mb-6 tracking-widest flex items-center gap-2">
                <FaUserTie /> Detail
              </h3>
              
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Assign Agent</label>
                  <select
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    className="w-full bg-[#F9F9F9] border-2 border-gray-100 p-3 rounded-2xl text-xs font-bold outline-none focus:border-[#D4AF37]/50 transition-all appearance-none shadow-inner"
                    required
                  >
                    <option value="">Choose Personnel</option>
                    {salesEmployees.map(emp => (
                      <option key={emp._id} value={emp._id}>{emp.name}</option>
                    ))}
                  </select>
                </div>

                {/* PREMIUM FILE UPLOAD BOX */}
                <div className="pt-4 border-t border-gray-100">
                   <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1 block mb-2">Excel Feed</label>
                   <div className="relative group border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center hover:border-[#D4AF37] transition-all bg-gray-50/50">
                      <input type="file" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                      <FaCloudUploadAlt className="mx-auto text-gray-300 group-hover:text-[#D4AF37] mb-2 transition-colors" size={30} />
                      <p className="text-[10px] font-bold text-gray-500 truncate px-2">
                        {excelFile ? excelFile.name : "Drop Excel or Click"}
                      </p>
                   </div>
                   <button
                    type="button"
                    onClick={handleExcelUpload}
                    className="w-full mt-4 bg-black text-[#D4AF37] py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg hover:bg-[#D4AF37] hover:text-white transition-all active:scale-95 flex items-center justify-center gap-2"
                   >
                     <FaFileExcel /> Process Bulk
                   </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: MANUAL ENTRY */}
          <div className="lg:col-span-8">
            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-[3rem] shadow-2xl border border-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FDFBF5] rounded-full -mr-16 -mt-16 blur-3xl opacity-50"></div>
              
              <h3 className="text-[10px] font-black text-[#D4AF37] uppercase mb-10 tracking-widest flex items-center gap-2">
                <FaPlusCircle /> Manual 
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {[
                  { label: "Petrol Pump Name", name: "petrolPumpName", icon: <FaGasPump />, placeholder: "Pump Heading" },
                  { label: "Incharge Name", name: "name", icon: <FaUser />, placeholder: "Contact Person" },
                  { label: "Contact Number", name: "contact", icon: <FaPhoneAlt />, placeholder: "+91 ..." },
                  { label: "District", name: "district", icon: <FaCity />, placeholder: "Location City" },
                  { label: "State Region", name: "state", icon: <FaGlobe />, placeholder: "State" },
                ].map((field) => (
                  <div key={field.name} className="space-y-2 text-left">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">{field.label}</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#D4AF37] transition-all group-focus-within:scale-110">
                        {field.icon}
                      </div>
                      <input
                        name={field.name}
                        value={lead[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        className="w-full bg-[#F9F9F9] border-2 border-gray-100 focus:bg-white focus:border-[#D4AF37]/50 p-3.5 pl-12 rounded-2xl text-xs font-bold outline-none transition-all shadow-inner"
                        required
                      />
                    </div>
                  </div>
                ))}

                <div className="md:col-span-2 space-y-2 text-left">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Complete Address Detail</label>
                  <div className="relative group">
                    <div className="absolute top-4 left-4 text-[#D4AF37]">
                      <FaMapMarkerAlt />
                    </div>
                    <textarea
                      name="address"
                      rows={2}
                      value={lead.address}
                      onChange={handleChange}
                      className="w-full bg-[#F9F9F9] border-2 border-gray-100 focus:bg-white focus:border-[#D4AF37]/50 p-6 pl-15 rounded-[2rem] text-xs font-bold outline-none transition-all shadow-inner resize-none"
                      placeholder="Real Location"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="mt-10 flex justify-start">
                <button
                  type="submit"
                  className="px-12 py-4 rounded-2xl bg-gradient-to-r from-[#1a1a1a] to-[#333] text-white hover:from-[#B8860B] hover:to-[#D4AF37] transition-all duration-500 shadow-xl flex items-center gap-4 group active:scale-95"
                >
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Register Lead</span>
                  <FaPlusCircle className="text-[#D4AF37] group-hover:text-white transition-colors" />
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LeadUploadForm;