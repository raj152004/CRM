import LeadFormModal from "../pages/LeadFormModal";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { isToday } from "date-fns";
import { useAuth } from "../context/AuthContext";
import { FaSearch, FaFileInvoiceDollar, FaRegCalendarCheck } from "react-icons/fa";

const OrderConfirmedLeads = () => {
  const { user } = useAuth();
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleRowClick = (lead) => {
    setSelectedLead(lead);
    setModalOpen(true);
  };

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const token = localStorage.getItem("token");
        const url = user?.role === "HR" || user?.role === "admin"
            ? "/api/lead/order-confirmed-all"
            : "/api/lead/order-confirmed-my";

        const res = await axios.get(url, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setLeads(res.data || []);
      } catch (err) {
        console.log(err);
      }
    };
    if (user) fetchLeads();
  }, [user]);

  const filteredLeads = leads.filter((lead) => {
    const term = search.toLowerCase();
    return (
      lead.name?.toLowerCase().includes(term) ||
      lead.petrolPumpName?.toLowerCase().includes(term) ||
      lead.contact?.includes(term) ||
      lead.roCode?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen bg-[#F8F9FA] p-3 md:p-6 font-sans text-gray-800">
      <div className="max-w-[1400px] mx-auto">
        
        {/* COMPACT HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <div className="border-l-4 border-[#D4AF37] pl-4">
            <h2 className="text-xl md:text-2xl font-black text-gray-900 uppercase italic leading-tight">
              Order <span className="text-[#D4AF37]">Confirmed</span>
            </h2>
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-0.5">Premium Terminal Results</p>
          </div>
<div className="relative w-full md:w-80 group">

  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-transform group-focus-within:scale-110">
    <FaSearch size={13} className="text-[#D4AF37]" />
  </div>

  <input
    type="text"
    placeholder="Search pump or contact..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full bg-white border-2 border-gray-100 p-2.5 pl-11 rounded-xl text-[11px] font-bold text-gray-700 outline-none focus:border-[#D4AF37] focus:ring-0 transition-all shadow-sm placeholder:text-gray-300"
  />
</div>
        </div>

        {/* COMPACT TABLE WRAPPER */}
        <div className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.04)] rounded-2xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto overflow-y-hidden">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-black text-[#D4AF37] text-[10px] uppercase tracking-widest">
                  <th className="px-4 py-4 font-black">Petrol Pump</th>
                  <th className="px-4 py-4 font-black">Details</th>
                  <th className="px-4 py-4 font-black">Identity</th>
                  <th className="px-4 py-4 font-black">Location</th>
                  <th className="px-4 py-4 font-black">Date</th>
                  <th className="px-4 py-4 font-black text-center">Status</th>
                  <th className="px-4 py-4 font-black">Files</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-50">
                {filteredLeads.map((lead) => (
                  <tr
                    key={lead._id}
                    onClick={() => handleRowClick(lead)}
                    className="group hover:bg-[#FDFBF5] cursor-pointer transition-all duration-200"
                  >
                    <td className="px-4 py-3">
                      <div className="text-[11px] font-black text-gray-900 truncate w-40 group-hover:text-[#B8860B]">
                        {lead.petrolPumpName || lead.roCode || "N/A"}
                      </div>
                      <div className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter mt-0.5 italic">Ref: {lead._id?.slice(-5)}</div>
                    </td>

                    <td className="px-4 py-3">
                      <div className="text-[11px] font-black text-gray-800 leading-none">{lead.leadType || "N/A"}</div>
                      <div className="text-[9px] text-[#D4AF37] font-black uppercase mt-1 leading-tight">
                         {lead.leadType === "Project" 
                           ? `${lead.projectType || ""}`
                           : lead.leadType === "Product" 
                           ? `${lead.productType || ""}`
                           : "Direct"}
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <div className="text-[11px] font-bold text-gray-800">{lead.name}</div>
                      <div className="text-[10px] font-bold text-gray-500">{lead.contact}</div>
                    </td>

                    <td className="px-4 py-3">
                      <div className="text-[10px] font-medium text-gray-600 truncate w-32">{lead.address}</div>
                      <div className="flex gap-1.5 mt-1">
                        <span className="text-[8px] font-black text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded uppercase">{lead.district}</span>
                        <span className="text-[8px] font-black text-[#D4AF37] bg-[#FDFBF5] px-1.5 py-0.5 rounded uppercase">{lead.state}</span>
                      </div>
                    </td>

                    <td className="px-4 py-3">
                       <div className="flex items-center gap-1.5">
                        {isToday(new Date(lead.createdAt)) && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37] animate-pulse shrink-0"></span>
                        )}
                        <span className="text-[10px] font-bold text-gray-700 whitespace-nowrap">
                          {new Date(lead.createdAt).toLocaleDateString("en-IN", { day: '2-digit', month: 'short' })}
                        </span>
                       </div>
                    </td>

                    <td className="px-4 py-3 text-center">
                      <div className="inline-flex flex-col gap-0.5">
                        <span className="text-[9px] font-black uppercase text-green-600 bg-green-50 px-2 py-0.5 rounded border border-green-100 tracking-tighter">
                          {lead.leadStage?.split(' ')[0]}
                        </span>
                        <span className="text-[8px] font-bold text-gray-400 uppercase italic whitespace-nowrap">{lead.callStatus || "NA"}</span>
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      {lead.excelFileName ? (
                        <a
                          href={`http://localhost:5000/uploads/${lead.excelFileName}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[9px] font-black text-blue-600 hover:text-blue-800 uppercase bg-blue-50 px-2 py-1.5 rounded-lg transition-all"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FaFileInvoiceDollar size={10} /> DOC
                        </a>
                      ) : (
                        <span className="text-[9px] font-bold text-gray-300 italic">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredLeads.length === 0 && (
            <div className="py-16 text-center flex flex-col items-center justify-center gap-3">
              <FaRegCalendarCheck size={40} className="text-gray-100" />
              <div className="text-[10px] text-gray-400 font-black uppercase tracking-widest italic">
                Archives Empty: No Results Found
              </div>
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

export default OrderConfirmedLeads;