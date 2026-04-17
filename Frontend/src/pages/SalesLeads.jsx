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
          user?.role === "HR" || user?.role === "admin"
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
                <th className="p-3">Source</th>
                 <th className="p-3">File</th>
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
                  <td className="p-3 text-xs">
                   {lead.source === "excel" ? (
                     <span className="text-green-600 font-bold">Excel</span>
                         ) : (
                    <span className="text-blue-600 font-bold">Manual</span>
                             )}
                       </td>

                 {/* <td className="p-3 text-xs">
                      {lead.excelFileName || "-"}
                     </td> */}
                     <td className="p-3 text-xs">
  {lead.excelFileName ? (
    <a
      href={`http://localhost:5000/uploads/${lead.excelFileName}`}
      target="_blank"
      rel="noreferrer"
      className="text-blue-600 underline"
      onClick={(e) => e.stopPropagation()} // 🔥 row click se bachne ke liye
    >
      Open File
    </a>
  ) : (
    "-"
  )}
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