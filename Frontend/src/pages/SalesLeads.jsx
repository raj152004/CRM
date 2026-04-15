// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { isToday } from "date-fns";
// import { toast } from "react-toastify";
// import { useAuth } from "../context/AuthContext";
// import "react-toastify/dist/ReactToastify.css";
// import Listings from "../components/EmployeesClickMe";

// const SalesLeadList = () => {
//   const { user } = useAuth();
//   const [leads, setLeads] = useState([]);
//   const [search, setSearch] = useState("");
//   const [descriptions, setDescriptions] = useState({});
//   const [statuses, setStatuses] = useState({});
//   const [selectedLead, setSelectedLead] = useState(null);
//   const [modalOpen, setModalOpen] = useState(false);

//   const [savedLeads, setSavedLeads] = useState(() => {
//     const saved = localStorage.getItem("savedLeads");
//     return saved ? JSON.parse(saved) : [];
//   });

//   useEffect(() => {
//     const fetchLeads = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const res = await axios.get("/api/lead/", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setLeads(res.data);
//       } catch (error) {
//         console.error("Error fetching leads:", error);
//       }
//     };
//     fetchLeads();
//   }, []);

//   const handleDescriptionChange = (leadId, value) => {
//     setDescriptions((prev) => ({
//       ...prev,
//       [leadId]: value,
//     }));
//   };

//   const handleStatusChange = (leadId, value) => {
//     setStatuses((prev) => ({
//       ...prev,
//       [leadId]: value,
//     }));
//   };

//   const handleSaveDescription = async (leadId) => {
//     try {
//       const payload = {
//         leadId: leadId,
//         employeeId: user._id,
//         description: descriptions[leadId],
//         status: statuses[leadId] || "",
//       };

//       await axios.post("/api/sales-updates", payload);
//       toast.success("Saved successfully", {
//         style: { border: '1px solid #D4AF37', color: '#333' }
//       });

//       const updated = [...savedLeads, leadId];
//       setSavedLeads(updated);
//       localStorage.setItem("savedLeads", JSON.stringify(updated));
//     } catch (error) {
//       console.error("Error saving:", error);
//       toast.error("Failed to save");
//     }
//   };

//   const clearSavedLeads = () => {
//     setSavedLeads([]);
//     localStorage.removeItem("savedLeads");
//   };

//   const filteredLeads = leads.filter((lead) => {
//     const name = lead.name?.toString().toLowerCase() || "";
//     const code = lead.roCode?.toString().toLowerCase() || "";
//     const searchTerm = search.toLowerCase();

//     return name.includes(searchTerm) || code.includes(searchTerm);
//   });

//   const handleOpenModal = (lead) => {
//     setSelectedLead(lead); 
//     setModalOpen(true); 
//   };

//   useEffect(() => {
//     const fetchInitialData = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         const [leadsRes] = await Promise.all([
//           axios.get("/api/lead/", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//         ]);

//         setLeads(leadsRes.data);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };

//     fetchInitialData();
//   }, []);

//   const appendToDescription = (text) => {
//     setDescriptions((prev) => ({
//       ...prev,
//       [selectedLead._id]: (prev[selectedLead._id] || "") + " " + text,
//     }));
//   };

//   return (
//     <div className="min-h-screen bg-[#F5F5F5] p-4 md:p-8 font-sans">
//       <div className="max-w-[1400px] mx-auto">
        
//         {/* HEADER SECTION */}
//         <div className="mb-8 border-b-2 border-[#D4AF37] pb-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
//           <div>
//             <h2 className="text-3xl font-black text-gray-800 uppercase italic">
//               Sales <span className="text-[#D4AF37]">Leads</span>
//             </h2>
//             <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">
//               Executive Outreach Portal
//             </p>
//           </div>
//           <div className="relative w-full md:w-80">
//             <input
//               type="text"
//               placeholder="Search by Name or RO Code..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-[#D4AF37] outline-none text-sm font-medium bg-white shadow-sm transition-all"
//             />
//           </div>
//         </div>

//         {/* TABLE SECTION */}
//         <div className="overflow-x-auto rounded-xl shadow-xl border border-[#D4AF37]/20 bg-white">
//           <table className="w-full text-left border-collapse min-w-max">
//             <thead>
//               <tr className="bg-black text-[#D4AF37]">
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest">RO Code</th>
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest">Name</th>
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest">Contact</th>
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest">Location</th>
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest">Date</th>
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest">Status</th>
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Action</th>
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Listing</th>
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest">Log Requirement</th>
//                 <th className="p-4 uppercase text-[10px] font-black tracking-widest text-center">Update</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-100">
//               {filteredLeads.map((lead) => (
//                 <tr
//                   key={lead._id}
//                   className={`transition-colors ${
//                     isToday(new Date(lead.createdAt)) ? "bg-[#FDFBF5]" : "bg-white hover:bg-gray-50"
//                   }`}
//                 >
//                   <td className="p-3 text-xs font-bold text-gray-800">{lead.roCode}</td>
//                   <td className="p-3 text-xs font-black text-gray-800 uppercase">{lead.name}</td>
//                   <td className="p-3 text-xs font-mono text-gray-600">{lead.contact}</td>
//                   <td className="p-3 text-xs text-gray-600">
//                     <span className="block truncate max-w-[120px]" title={lead.address}>{lead.address}</span>
//                     <span className="text-[9px] font-black uppercase text-[#D4AF37]">{lead.state}</span>
//                   </td>
//                   <td className="p-3 text-xs font-medium text-gray-500">
//                     {isToday(new Date(lead.createdAt)) && (
//                       <span className="inline-block mb-1 bg-[#D4AF37] text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest">
//                         New
//                       </span>
//                     )}
//                     <br />
//                     {new Date(lead.createdAt).toLocaleDateString("en-IN")}
//                   </td>

//                   <td className="p-3">
//                     <select
//                       value={statuses[lead._id] || ""}
//                       onChange={(e) => handleStatusChange(lead._id, e.target.value)}
//                       className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-xs font-bold focus:border-[#D4AF37] outline-none text-gray-700 cursor-pointer"
//                     >
//                       <option value="">-- Select --</option>
//                       <option value="Follow-Up">Follow-Up</option>
//                       <option value="Pending">Pending</option>
//                       <option value="Not Interested">Not Interested</option>
//                       <option value="Completed">Complete</option>
//                     </select>
//                   </td>

//                   <td className="p-3 text-center">
//                     <a 
//                       href={`tel:${lead.contact}`} 
//                       className="inline-flex items-center justify-center bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white h-8 w-8 rounded-full transition-colors"
//                       title="Call Lead"
//                     >
//                       📞
//                     </a>
//                   </td>

//                   <td className="p-3 text-center">
//                     <button
//                       onClick={() => handleOpenModal(lead)}
//                       className="bg-black text-[#D4AF37] hover:bg-gray-900 border border-[#D4AF37]/50 px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all shadow-md active:scale-95 whitespace-nowrap"
//                     >
//                       View List
//                     </button>
//                   </td>

//                   <td className="p-3">
//                     <textarea
//                       rows="2"
//                       placeholder="Add remarks..."
//                       value={descriptions[lead._id] || ""}
//                       onChange={(e) => handleDescriptionChange(lead._id, e.target.value)}
//                       className="w-full min-w-[180px] text-xs p-2 bg-gray-50 border border-gray-200 rounded-lg focus:border-[#D4AF37] outline-none resize-none transition-all placeholder:text-gray-400"
//                     />
//                   </td>

//                   <td className="p-3 text-center">
//                     {savedLeads.includes(lead._id) ? (
//                       <span
//                         className="text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded border bg-gray-50 block whitespace-nowrap"
//                         style={{
//                           borderColor:
//                             lead.status === "Completed" ? "#22c55e"
//                               : lead.status === "Not Interested" ? "#ef4444"
//                               : lead.status === "Follow-Up" ? "#f97316"
//                               : "#3b82f6",
//                           color:
//                             lead.status === "Completed" ? "#16a34a"
//                               : lead.status === "Not Interested" ? "#dc2626"
//                               : lead.status === "Follow-Up" ? "#ea580c"
//                               : "#2563eb",
//                         }}
//                       >
//                         {statuses[lead._id] || "Saved"}
//                       </span>
//                     ) : (
//                       <button 
//                         onClick={() => handleSaveDescription(lead._id)}
//                         className="bg-[#D4AF37] text-white hover:bg-[#AA8C2C] px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all shadow-md active:scale-95"
//                       >
//                         Save
//                       </button>
//                     )}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
          
//           {filteredLeads.length === 0 && (
//             <div className="p-10 text-center text-gray-400 italic text-sm font-medium">
//               No leads found matching your search.
//             </div>
//           )}
//         </div>

//         {/* MODAL */}
//         <Listings
//           open={modalOpen}
//           onClose={() => setModalOpen(false)}
//           selectedLead={selectedLead}
//           appendToDescription={appendToDescription}
//         />
//       </div>
//     </div>
//   );
// };

// export default SalesLeadList;
import LeadFormModal from "../pages/LeadFormModal";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { isToday } from "date-fns";
import { useAuth } from "../context/AuthContext";

const SalesLeadList = () => {
  const { user } = useAuth();
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleRowClick = (lead) => {
    setSelectedLead(lead);
    setModalOpen(true);
  };

  // ✅ FETCH LEADS
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const token = localStorage.getItem("token");

        const url =
          user?.role === "HR"
            ? "/api/lead"
            : "/api/lead/my-leads";

        const res = await axios.get(url, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setLeads(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    if (user) {
      fetchLeads();
    }
  }, [user]);

  const filteredLeads = leads.filter((lead) => {
    const term = search.toLowerCase();
    return (
      lead.name.toLowerCase().includes(term) ||
      lead.roCode.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-4 md:p-8">
      <div className="max-w-[1300px] mx-auto">

        {/* HEADER */}
        <div className="mb-6 border-b-2 border-[#D4AF37] pb-3 flex justify-between items-center">
          <h2 className="text-2xl font-black text-gray-800 uppercase italic">
            My <span className="text-[#D4AF37]">Leads</span>
          </h2>

          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-2 border rounded-lg text-sm"
          />
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto bg-white shadow-xl rounded-xl border border-[#D4AF37]/20">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-black text-[#D4AF37] text-xs uppercase">
                <th className="p-3">RO Code</th>
                <th className="p-3">Name</th>
                <th className="p-3">Contact</th>
                <th className="p-3">Location</th>
                <th className="p-3">Date</th>
                <th className="p-3">Call Status</th>
                <th className="p-3">Lead Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredLeads.map((lead) => (
                <tr
                  key={lead._id}
                  onClick={() => handleRowClick(lead)}
                  className="border-t cursor-pointer"
                >
                  <td className="p-3 text-xs font-bold">{lead.roCode}</td>
                  <td className="p-3 text-xs font-semibold">{lead.name}</td>
                  <td className="p-3 text-xs">{lead.contact}</td>

                  <td className="p-3 text-xs">
                    {lead.address}
                    <br />
                    <span className="text-[10px] text-[#D4AF37] font-bold">
                      {lead.state}
                    </span>
                  </td>

                  <td className="p-3 text-xs">
                    {isToday(new Date(lead.createdAt)) && (
                      <span className="bg-[#D4AF37] text-white px-1 mr-1 text-[9px] rounded">
                        New
                      </span>
                    )}
                    {new Date(lead.createdAt).toLocaleDateString("en-IN")}
                  </td>

                  {/* ✅ CALL STATUS SHOW */}
                  <td className="p-3 text-xs">
                    {lead.callStatus || "-"}
                  </td>

                  {/* ✅ LEAD STATUS SHOW */}
                  <td className="p-3 text-xs font-semibold">
                    {lead.leadStatus || "-"}
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

          {filteredLeads.length === 0 && (
            <div className="p-6 text-center text-gray-400">
              No leads found
            </div>
          )}
        </div>
      </div>

      <LeadFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        lead={selectedLead}
        onUpdate={() => window.location.reload()}
      />
    </div>
  );
};

export default SalesLeadList;