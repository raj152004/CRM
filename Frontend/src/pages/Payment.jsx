import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { FaMoneyCheckAlt, FaSearch, FaFileInvoiceDollar, FaCheckCircle, FaFileDownload } from "react-icons/fa";

const Payment = () => {
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const token = localStorage.getItem("token");

  // --- 1. FETCH LIVE PAYROLL DATA ---
  const fetchSalaries = async () => {
    try {
      setLoading(true);
      // Backend URL se live data fetch karna
      const res = await axios.get("http://localhost:5000/api/payroll", { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      setSalaries(res.data);
    } catch (error) {
      console.error("Fetch Payroll Error:", error);
      toast.error("Failed to load payroll data");
      setSalaries([]); // Fallback to empty array if API fails
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSalaries();
  }, []);

  // --- 2. PROCESS PAYMENT HANDLER ---
  const handleProcessPayment = async (id, name) => {
    try {
      // Live API call to process payment
      await axios.put(`http://localhost:5000/api/payroll/process/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success(`Salary processed for ${name}!`);
      
      // Optimistic UI update (Instant change without refresh)
      setSalaries(salaries.map(s => (s._id === id || s.id === id) ? { ...s, status: "Paid" } : s));
    } catch (error) {
      toast.error(`Failed to process salary for ${name}`);
    }
  };

  // --- 3. DOWNLOAD SALARY SLIP HANDLER ---
  const handleDownloadSlip = (id, name) => {
    // Assuming backend gives a PDF route or you generate it on the fly
    toast.success(`Downloading salary slip for ${name}...`);
    // Real implementation logic:
    // window.open(`http://localhost:5000/api/payroll/slip/${id}?token=${token}`, '_blank');
  };

  // --- DYNAMIC CALCULATIONS FOR CARDS ---
  const totalPayroll = salaries.reduce((acc, curr) => acc + (curr.net || 0), 0);
  const pendingClearance = salaries.filter(s => s.status !== "Paid").reduce((acc, curr) => acc + (curr.net || 0), 0);
  const successfullyPaid = salaries.filter(s => s.status === "Paid").reduce((acc, curr) => acc + (curr.net || 0), 0);

  // Search Filter
  const filteredSalaries = salaries.filter(s => s.name?.toLowerCase().includes(searchTerm.toLowerCase()));

  if (loading) return <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center font-black text-[#D4AF37] animate-pulse text-xs uppercase tracking-widest">Loading Payroll Data...</div>;

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans">
      
      {/* HEADER */}
      <div className="mb-8 border-b border-[#D4AF37]/30 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-2xl font-black italic tracking-tight text-gray-800 uppercase">
            Payroll <span className="text-[#D4AF37]">Management</span>
          </h2>
          <p className="text-[10px] font-black text-[#B8860B] uppercase tracking-[0.4em]">Employee Salary Records</p>
        </div>
        
        {/* SEARCH BAR */}
        <div className="relative w-full sm:w-64">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={14} />
          <input 
            type="text" 
            placeholder="Search Employee..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-[#D4AF37]/30 rounded-xl pl-9 pr-4 py-2.5 text-xs font-bold text-gray-800 outline-none focus:ring-2 focus:ring-[#D4AF37]/50 transition-all shadow-sm"
          />
        </div>
      </div>

      {/* SUMMARY CARDS (DYNAMICALLY CALCULATED) */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl shadow-sm border-l-4 border-black">
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Payroll</p>
          <h4 className="text-xl sm:text-2xl font-black text-gray-800">₹{totalPayroll.toLocaleString()}</h4>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-sm border-l-4 border-[#D4AF37]">
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Pending Clearance</p>
          <h4 className="text-xl sm:text-2xl font-black text-[#D4AF37]">₹{pendingClearance.toLocaleString()}</h4>
        </div>
        <div className="col-span-2 md:col-span-1 bg-white p-5 rounded-2xl shadow-sm border-l-4 border-green-500">
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Successfully Paid</p>
          <h4 className="text-xl sm:text-2xl font-black text-green-600">₹{successfullyPaid.toLocaleString()}</h4>
        </div>
      </div>

      {/* SALARY LIST */}
      <div className="grid grid-cols-1 gap-4">
        {filteredSalaries.length > 0 ? (
          filteredSalaries.map((emp) => (
            <div key={emp._id || emp.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5 transition-all hover:shadow-md border-l-8 border-[#D4AF37]">
              
              {/* Employee Info */}
              <div className="flex-1 w-full lg:w-auto">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-[#D4AF37] border border-gray-100 font-black text-sm">
                    {emp.name?.charAt(0) || "U"}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-800 uppercase tracking-tight">{emp.name}</h4>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{emp.role}</p>
                  </div>
                </div>
              </div>

              {/* Salary Details */}
              <div className="flex-1 w-full flex justify-between sm:justify-center items-center gap-2 sm:gap-8 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <div className="text-center">
                  <p className="text-[9px] font-black text-gray-400 uppercase">Basic Pay</p>
                  <p className="text-xs font-bold text-gray-800">₹{emp.basic?.toLocaleString() || 0}</p>
                </div>
                <div className="text-center">
                  <p className="text-[9px] font-black text-red-400 uppercase">- Deductions</p>
                  <p className="text-xs font-bold text-red-500">₹{emp.deductions?.toLocaleString() || 0}</p>
                </div>
                <div className="text-center">
                  <p className="text-[9px] font-black text-green-500 uppercase tracking-widest">Net Salary</p>
                  <p className="text-sm font-black text-green-600">₹{emp.net?.toLocaleString() || 0}</p>
                </div>
              </div>

              {/* Action Buttons (Slip & Process) */}
              <div className="w-full lg:w-auto flex flex-col sm:flex-row justify-end items-center gap-2 mt-2 lg:mt-0">
                
                {/* Download Slip Button */}
                <button 
                  onClick={() => handleDownloadSlip(emp._id || emp.id, emp.name)}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gray-100 text-gray-600 border border-gray-200 text-[10px] font-black uppercase tracking-widest hover:bg-gray-200 transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2"
                >
                  <FaFileDownload size={14} /> Slip
                </button>

                {/* Pay Status Button */}
                {emp.status === "Paid" ? (
                  <button disabled className="w-full sm:w-auto px-6 py-3 rounded-xl bg-green-50 text-green-600 border border-green-100 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2">
                    <FaCheckCircle size={14} /> Cleared
                  </button>
                ) : (
                  <button 
                    onClick={() => handleProcessPayment(emp._id || emp.id, emp.name)}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-black text-[#D4AF37] text-[10px] font-black uppercase tracking-widest hover:bg-gray-900 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                  >
                    <FaFileInvoiceDollar size={14} /> Process Pay
                  </button>
                )}

              </div>

            </div>
          ))
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest">No Employee Records Found</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default Payment;