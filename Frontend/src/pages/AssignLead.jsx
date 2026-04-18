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

  // Fetch Sales Employees
  useEffect(() => {
    const fetchSalesEmployees = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "/api/employees/sales-employees",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setSalesEmployees(res.data);
      } catch (error) {
        toast.error("Failed to load employees");
      }
    };

    fetchSalesEmployees();
  }, []);

  const handleChange = (e) => {
    setLead({
      ...lead,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    setExcelFile(e.target.files[0]);
  };

  // Excel Upload
  const handleExcelUpload = async () => {
    if (!assignedTo)
      return toast.error("Select employee");

    if (!excelFile)
      return toast.error("Select Excel file");

    const formData = new FormData();
    formData.append("excelFile", excelFile);
    formData.append("assignedTo", assignedTo);

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "/api/lead/upload-excel",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(
        "Excel uploaded successfully"
      );

      setExcelFile(null);
    } catch (err) {
      console.log(err.response?.data);

      toast.error(
        err.response?.data?.error ||
          "Upload failed"
      );
    }
  };

  // Manual Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!assignedTo)
      return toast.error("Select employee");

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
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Lead added");

      onLeadAdded &&
        onLeadAdded(res.data);

      setLead({
        petrolPumpName: "",
        name: "",
        address: "",
        district: "",
        state: "",
        contact: "",
      });
    } catch (error) {
      toast.error("Failed to upload");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-4 md:p-8">
      <div className="max-w-[900px] mx-auto bg-white shadow-xl rounded-xl border border-[#D4AF37]/20 p-6">

        {/* HEADER */}
        <div className="mb-6 border-b-2 border-[#D4AF37] pb-3">
          <h2 className="text-2xl font-black text-gray-800 uppercase italic">
            Upload{" "}
            <span className="text-[#D4AF37]">
              Leads
            </span>
          </h2>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* Assign */}
          <div>
            <label className="text-xs font-bold text-gray-600">
              Assign Employee
            </label>

            <select
              value={assignedTo}
              onChange={(e) =>
                setAssignedTo(
                  e.target.value
                )
              }
              className="w-full border p-2 rounded mt-1 text-sm"
              required
            >
              <option value="">
                Select
              </option>

              {salesEmployees.map(
                (emp) => (
                  <option
                    key={emp._id}
                    value={emp._id}
                  >
                    {emp.name} (
                    {emp.email})
                  </option>
                )
              )}
            </select>
          </div>

          {/* Manual Entry */}
          <div className="border-t pt-4">
            <h3 className="text-sm font-black text-[#D4AF37] mb-3 uppercase">
              Manual Entry
            </h3>

            <div className="grid md:grid-cols-2 gap-4">

              <input
                name="petrolPumpName"
                placeholder="Petrol Pump Name"
                value={
                  lead.petrolPumpName
                }
                onChange={
                  handleChange
                }
                className="border p-2 rounded text-sm"
                required
              />

              <input
                name="name"
                placeholder="Name"
                value={lead.name}
                onChange={
                  handleChange
                }
                className="border p-2 rounded text-sm"
                required
              />

              <input
                name="contact"
                placeholder="Contact"
                value={
                  lead.contact
                }
                onChange={
                  handleChange
                }
                className="border p-2 rounded text-sm"
                required
              />

              <input
                name="district"
                placeholder="District"
                value={
                  lead.district
                }
                onChange={
                  handleChange
                }
                className="border p-2 rounded text-sm"
                required
              />

              <input
                name="state"
                placeholder="State"
                value={
                  lead.state
                }
                onChange={
                  handleChange
                }
                className="border p-2 rounded text-sm"
                required
              />

              <input
                name="address"
                placeholder="Address"
                value={
                  lead.address
                }
                onChange={
                  handleChange
                }
                className="border p-2 rounded text-sm md:col-span-2"
                required
              />
            </div>

            <button
              type="submit"
              className="mt-4 bg-[#D4AF37] text-white px-5 py-2 rounded text-xs font-bold uppercase"
            >
              Add Lead
            </button>
          </div>

          {/* Bulk Upload */}
          <div className="border-t pt-4">
            <h3 className="text-sm font-black text-[#D4AF37] mb-3 uppercase">
              Bulk Upload
            </h3>

            <input
              type="file"
              onChange={
                handleFileChange
              }
            />

            <button
              type="button"
              onClick={
                handleExcelUpload
              }
              className="ml-3 bg-black text-[#D4AF37] px-4 py-2 rounded text-xs font-bold"
            >
              Upload Excel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default LeadUploadForm;