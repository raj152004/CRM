// import { useState, useEffect } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";

// const LeadFormModal = ({ open, onClose, lead, onUpdate }) => {
//   const [form, setForm] = useState({});

//   useEffect(() => {
//     if (lead) {
//       setForm({
//         leadType: lead.leadType || "",
//         callStatus: lead.callStatus || "",
//         leadStage: lead.leadStage || "",
//         leadStatus: lead.leadStatus || "",
//         followUpDate: lead.followUpDate?.split("T")[0] || "",
//         followUpTime: lead.followUpTime || "",
//         remarks: lead.description || "",
//       });
//     }
//   }, [lead]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       if (!form.leadType || !form.leadStatus) {
//         toast.error("Please select Lead Type and Lead Status");
//         return;
//       }

//       const payload = {
//         leadId: lead._id,
//         leadType: form.leadType,
//         callStatus: form.callStatus,
//         leadStage: form.leadStage,
//         leadStatus: form.leadStatus,
//         followUpDate: form.followUpDate,
//         followUpTime: form.followUpTime,
//         remarks: form.remarks
//       };

//       console.log("Sending Data:", payload);

//       const res = await axios.put(
//         "/api/lead/update-lead",
//         payload,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       console.log("Response:", res.data);

//       toast.success("Lead Updated 🚀");
//       onUpdate();
//       onClose();

//     } catch (err) {
//       console.error("ERROR:", err.response?.data || err.message);
//       toast.error("Update failed ❌");
//     }
//   };
//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

//       {/* MODAL BOX */}
//       <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#D4AF37]/30">

//         {/* HEADER */}
//         <div className="flex justify-between items-center px-6 py-4 border-b">
//           <h2 className="text-lg font-black text-gray-800 uppercase">
//             Update <span className="text-[#D4AF37]">Lead</span>
//           </h2>

//           <button
//             onClick={onClose}
//             className="text-gray-500 hover:text-red-500 text-xl"
//           >
//             ✕
//           </button>
//         </div>

//         {/* BODY */}
//         <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">

//           {/* GRID */}
//           <div className="grid grid-cols-2 gap-4">

//             {/* Lead Type */}
//             <div>
//               <label className="text-xs font-bold text-gray-600">
//                 Lead Type
//               </label>
//               <select
//                 name="leadType"
//                 value={form.leadType}
//                 onChange={handleChange}
//                 className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37] outline-none"
//               >
//                 <option value="">Select</option>
//                 <option>Fuel Order</option>
//                 <option>Lubricant / Oil</option>
//                 <option>New Business Inquiry</option>
//                 <option>Credit / Account Request</option>
//                 <option>Complaint / Issue</option>
//                 <option>General Inquiry</option>
//               </select>
//             </div>

//             {/* Call Status */}
//             <div>
//               <label className="text-xs font-bold text-gray-600">
//                 Call Status
//               </label>
//               <select
//                 name="callStatus"
//                 value={form.callStatus}
//                 onChange={handleChange}
//                 className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37]"
//               >
//                 <option value="">Select</option>
//                 <option>Not Called Yet</option>
//                 <option>Connected</option>
//                 <option>Not Answered</option>
//                 <option>Busy</option>
//                 <option>Switch Off</option>
//                 <option>Wrong Number</option>
//                 <option>Call Back Later</option>
//               </select>
//             </div>

//             {/* Lead Stage */}
//             <div>
//               <label className="text-xs font-bold text-gray-600">
//                 Lead Stage
//               </label>
//               <select
//                 name="leadStage"
//                 value={form.leadStage}
//                 onChange={handleChange}
//                 className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37]"
//               >
//                 <option value="">Select</option>
//                 <option>New</option>
//                 <option>Contacted</option>
//                 <option>Requirement Understood</option>
//                 <option>Follow-up Needed</option>
//                 <option>Order Confirmed</option>
//                 <option>Closed Won</option>
//                 <option>Closed Lost</option>
//               </select>
//             </div>

//             {/* Lead Status */}
//             <div>
//               <label className="text-xs font-bold text-gray-600">
//                 Lead Status
//               </label>
//               <select
//                 name="leadStatus"
//                 value={form.leadStatus}
//                 onChange={handleChange}
//                 className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37]"
//               >
//                 <option value="">Select</option>
//                 <option>Hot</option>
//                 <option>Warm</option>
//                 <option>Cold</option>
//                 <option>Not Interested</option>
//                 <option>On Hold</option>
//               </select>
//             </div>

//             {/* Follow-up Date */}
//             <div>
//               <label className="text-xs font-bold text-gray-600">
//                 Follow-up Date
//               </label>
//               <input
//                 type="date"
//                 name="followUpDate"
//                 value={form.followUpDate}
//                 onChange={handleChange}
//                 className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37]"
//               />
//             </div>

//             {/* Follow-up Time */}
//             <div>
//               <label className="text-xs font-bold text-gray-600">
//                 Follow-up Time
//               </label>
//               <input
//                 type="text"
//                 name="followUpTime"
//                 value={form.followUpTime}
//                 onChange={handleChange}
//                 placeholder="11:30 AM"
//                 className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37]"
//               />
//             </div>
//           </div>

//           {/* Remarks */}
//           <div>
//             <label className="text-xs font-bold text-gray-600">
//               Remarks
//             </label>
//             <textarea
//               name="remarks"
//               value={form.remarks}
//               onChange={handleChange}
//               rows="3"
//               placeholder="Enter conversation details..."
//               className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37]"
//             />
//           </div>
//         </div>

//         {/* FOOTER */}
//         <div className="flex justify-end gap-3 px-6 py-4 border-t bg-gray-50 rounded-b-2xl">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 text-sm border rounded-lg hover:bg-gray-100"
//           >
//             Cancel
//           </button>

//           <button
//             onClick={handleSubmit}
//             className="px-5 py-2 text-sm font-bold text-white bg-[#D4AF37] rounded-lg hover:bg-[#b8962e] shadow-md"
//           >
//             Save Changes
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LeadFormModal;
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const LeadFormModal = ({ open, onClose, lead, onUpdate }) => {
  const [form, setForm] = useState({});

  useEffect(() => {
    if (lead) {
      setForm({
        leadType: lead.leadType || "",
        projectType: lead.projectType || "",
        projectSubCategory: lead.projectSubCategory || "",
        productType: lead.productType || "",
        productVariant: lead.productVariant || "",
        callStatus: lead.callStatus || "",
        leadStage: lead.leadStage || "",
        leadStatus: lead.leadStatus || "",
        followUpDate: lead.followUpDate?.split("T")[0] || "",
        followUpTime: lead.followUpTime || "",
        remarks: lead.description || "",
      });
    }
  }, [lead]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "leadType") {
      setForm({ ...form, [name]: value, projectType: "", projectSubCategory: "", productType: "", productVariant: "" });
    } else if (name === "projectType") {
      setForm({ ...form, [name]: value, projectSubCategory: "" });
    } else if (name === "productType") {
      setForm({ ...form, [name]: value, productVariant: "" });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!form.leadType || !form.leadStatus) {
        toast.error("Please select Lead Type and Lead Status");
        return;
      }
      const payload = { leadId: lead._id, ...form };
      await axios.put("http://localhost:5000/api/lead/update-lead", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Lead Updated 🚀");
      onUpdate();
      onClose();
    } catch (err) {
      console.error("ERROR:", err.response?.data || err.message);
      toast.error("Update failed ❌");
    }
  };

  if (!open) return null;

  // Compact Styles
  const labelStyle = "text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1 block ml-1";
  const inputStyle = "w-full bg-[#F9FAFB] border border-gray-200 rounded-lg px-3 py-2 text-xs font-bold text-gray-700 outline-none focus:border-[#D4AF37] focus:bg-white transition-all appearance-none";

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-2 md:p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#D4AF37]/20 flex flex-col max-h-[95vh] md:max-h-[90vh]">

        {/* HEADER - Sticky */}
        <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center bg-white rounded-t-3xl shrink-0">
          <div>
            <h2 className="text-base font-black text-gray-900 uppercase tracking-tight">
              Update <span className="text-[#D4AF37]">Lead</span>
            </h2>
            <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest">Client Identity: {lead?._id?.slice(-6)}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 text-gray-400 hover:text-red-500 transition-all border border-gray-100"
          >
            ✕
          </button>
        </div>

        {/* BODY - Scrollable */}
        <div className="p-5 md:p-6 overflow-y-auto space-y-5 text-left custom-scrollbar">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Lead Type */}
            <div>
              <label className={labelStyle}>Lead Category</label>
              <select name="leadType" value={form.leadType} onChange={handleChange} className={inputStyle}>
                <option value="">Select Category</option>
                <option>Fuel Order</option>
                <option>Lubricant / Oil</option>
                <option>Project</option>
                <option>Product</option>
                <option>New Business Inquiry</option>
                <option>Credit / Account Request</option>
                <option>General Inquiry</option>
              </select>
            </div>

            {/* Call Status */}
            <div>
              <label className={labelStyle}>Engagement</label>
              <select name="callStatus" value={form.callStatus} onChange={handleChange} className={inputStyle}>
                <option value="">Select Status</option>
                <option>Not Called Yet</option>
                <option>Connected</option>
                <option>Not Answered</option>
                <option>Busy</option>
                <option>Switch Off</option>
                <option>Wrong Number</option>
                <option>Call Back Later</option>
                <option>Whatsapp-Detail</option>
              </select>
            </div>

            {/* NESTED PROJECT SECTION */}
            {form.leadType === "Project" && (
              <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#FDFBF5] p-4 rounded-2xl border border-[#D4AF37]/10 border-dashed animate-slide-up">

                {/* 1. Project Type Dropdown */}
                <div>
                  <label className="text-[9px] font-black text-[#B8860B] uppercase mb-1 block">Project Type</label>
                  <select
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="">Select Project</option>
                    <option value="Architecture Planning">Architecture Planning</option>
                    <option value="Pre Engineered Building">Pre Engineered Building</option>
                    <option value="Fuel Station Canopies">Fuel Station Canopies</option>
                    <option value="Pre Engineered Houses">Pre Engineered Houses</option>
                    <option value="Solar Energy Solutions">Solar Energy Solutions</option>
                    <option value="Civil Construction">Civil Construction</option>
                    <option value="">Others</option>


                  </select>
                </div>

                {/* 2. Dynamic Phase Dropdown */}
                {form.projectType && (
                  <div className="animate-fade-in">
                    <label className="text-[9px] font-black text-[#B8860B] uppercase mb-1 block">Project Phase</label>
                    <select
                      name="projectSubCategory"
                      value={form.projectSubCategory}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="">Select Phase</option>

                      {form.projectType === "Architecture Planning" && (
                        <>
                          <option value="Industrial Project Planning">Industrial Project Planning</option>
                          <option value="Commercial Building Desion">Commercial Building Desion</option>
                          <option value="Residential Architecture">Residential Architecture</option>
                        </>
                      )}

                      {form.projectType === "Pre Engineered Building" && (
                        <>
                          <option value="Custom PEB Desion">Custom PEB Desion</option>
                          <option value="Industrial Warehouse">Industrial Warehouse</option>
                          <option value="Factory Building">Factory Building</option>
                        </>
                      )}

                      {form.projectType === "Fuel Station Canopies" && (
                        <>
                          <option value="BPCL/HPCL/IOCL Canopies">BPCL/HPCL/IOCL Canopies</option>
                          <option value="Paver Block Work">Paver Block Work</option>
                          <option value="Canopy Foundation">Canopy Foundation</option>
                        </>
                      )}
                      {form.projectType === "Pre Engineered Houses" && (
                        <>
                          <option value="Custom House Plan">Custom House Plan</option>
                          <option value="LGFS Structure">LGFS Structure</option>
                          <option value="Interior Work">Interior Work</option>
                        </>
                      )}
                      {form.projectType === "Solar Energy Solutions" && (
                        <>
                          <option value="On Grid System">On Grid System</option>
                          <option value="Off Grid System">Off Grid System</option>
                          <option value="Rooftop Solar">Rooftop Solar</option>
                        </>
                      )}
                      {form.projectType === "Civil Construction" && (
                        <>
                          <option value="Petrol Pump Construction">Petrol Pump Construction</option>
                          <option value="Industrial Building">Industrial Building</option>
                          <option value="Commercial Projects">Commercial Projects</option>
                        </>
                      )}

                    </select>
                  </div>
                )}
              </div>
            )}

            {/* NESTED PRODUCT SECTION */}
            {form.leadType === "Product" && (
              <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#FDFBF5] p-4 rounded-2xl border border-[#D4AF37]/10 border-dashed animate-slide-up">

                {/* 1. Product Line Dropdown */}
                <div>
                  <label className="text-[9px] font-black text-[#B8860B] uppercase mb-1 block">Product Line</label>
                  <select
                    name="productType"
                    value={form.productType}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="">Select Product</option>3
                    <option value="Electrical Panel">Electrical Panel</option>
                    <option value="Air Compressor">Air Compressor</option>
                    <option value="Water Cooler">Water Cooler</option>
                    <option value="Fuel Dispenser">Fuel Dispenser</option>
                    <option value="Uniform">Uniform</option>
                    <option value="First Safety">First Safety</option>
                    <option value="Lights">Lights</option>
                    <option value="Generator">Generator</option>
                    <option value="Testing Kit">Testing Kit</option>
                    <option value="Security Device">Security Device</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* 2. Dynamic Variant Dropdown */}
                {form.productType && (
                  <div className="animate-fade-in">
                    <label className="text-[9px] font-black text-[#B8860B] uppercase mb-1 block">Specific Variant</label>
                    <select
                      name="productVariant"
                      value={form.productVariant}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="">Select Variant</option>

                      {form.productType === "Electrical Panel" && (
                        <>
                          <option value="63 AMP">63 AMP</option>
                          <option value="100 AMP">100 AMP</option>
                          <option value="125 AMP">125 AMP</option>
                        </>
                      )}

                      {form.productType === "Air Compressor" && (
                        <>
                          <option value="1 HP">1 HP</option>
                          <option value="2 HP">2 HP</option>
                          <option value="3 HP">3 HP</option>
                        </>
                      )}

                      {form.productType === "Water Cooler" && (
                        <>
                          <option value="40/80 SS">40L Storage / 80L Cooling (Small RO)</option>
                          <option value="60/120 SS">60L Storage / 120L Cooling (Standard)</option>
                          <option value="150/150 SS">150L Storage / 150L Cooling (Heavy Duty)</option>
                          <option value="Drinking Fountain">SS Drinking Water Fountain (Tap Type)</option>
                          <option value="Online Chiller">Online Water Chiller (High Flow)</option>
                          <option value="RO + Cooler Combo">Industrial RO + Water Cooler Integrated</option>
                        </>
                      )}

                    </select>
                  </div>
                )}
              </div>
            )}

            

            {/* NESTED PROJECT SECTION */}
            {form.leadType === "Project" && (
              <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#FDFBF5] p-4 rounded-2xl border border-[#D4AF37]/10 border-dashed animate-slide-up">

                {/* 1. Project Type Dropdown */}
                <div>
                  <label className="text-[9px] font-black text-[#B8860B] uppercase mb-1 block">Project Type</label>
                  <select
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="">Select Project</option>
                    <option value="Architecture Planning">Architecture Planning</option>
                    <option value="Pre Engineered Building">Pre Engineered Building</option>
                    <option value="Fuel Station Canopies">Fuel Station Canopies</option>
                    <option value="Pre Engineered Houses">Pre Engineered Houses</option>
                    <option value="Solar Energy Solutions">Solar Energy Solutions</option>
                    <option value="Civil Construction">Civil Construction</option>
                    <option value="">Others</option>


                  </select>
                </div>

                {/* 2. Dynamic Phase Dropdown */}
                {form.projectType && (
                  <div className="animate-fade-in">
                    <label className="text-[9px] font-black text-[#B8860B] uppercase mb-1 block">Project Phase</label>
                    <select
                      name="projectSubCategory"
                      value={form.projectSubCategory}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="">Select Phase</option>

                      {form.projectType === "Architecture Planning" && (
                        <>
                          <option value="Industrial Project Planning">Industrial Project Planning</option>
                          <option value="Commercial Building Desion">Commercial Building Desion</option>
                          <option value="Residential Architecture">Residential Architecture</option>
                        </>
                      )}

                      {form.projectType === "Pre Engineered Building" && (
                        <>
                          <option value="Custom PEB Desion">Custom PEB Desion</option>
                          <option value="Industrial Warehouse">Industrial Warehouse</option>
                          <option value="Factory Building">Factory Building</option>
                        </>
                      )}

                      {form.projectType === "Fuel Station Canopies" && (
                        <>
                          <option value="BPCL/HPCL/IOCL Canopies">BPCL/HPCL/IOCL Canopies</option>
                          <option value="Paver Block Work">Paver Block Work</option>
                          <option value="Canopy Foundation">Canopy Foundation</option>
                        </>
                      )}
                      {form.projectType === "Pre Engineered Houses" && (
                        <>
                          <option value="Custom House Plan">Custom House Plan</option>
                          <option value="LGFS Structure">LGFS Structure</option>
                          <option value="Interior Work">Interior Work</option>
                        </>
                      )}
                      {form.projectType === "Solar Energy Solutions" && (
                        <>
                          <option value="On Grid System">On Grid System</option>
                          <option value="Off Grid System">Off Grid System</option>
                          <option value="Rooftop Solar">Rooftop Solar</option>
                        </>
                      )}
                      {form.projectType === "Civil Construction" && (
                        <>
                          <option value="Petrol Pump Construction">Petrol Pump Construction</option>
                          <option value="Industrial Building">Industrial Building</option>
                          <option value="Commercial Projects">Commercial Projects</option>
                        </>
                      )}

                    </select>
                  </div>
                )}
              </div>
            )}

            {/* NESTED PRODUCT SECTION */}
            {form.leadType === "Product" && (
              <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#FDFBF5] p-4 rounded-2xl border border-[#D4AF37]/10 border-dashed animate-slide-up">

                {/* 1. Product Line Dropdown */}
                <div>
                  <label className="text-[9px] font-black text-[#B8860B] uppercase mb-1 block">Product Line</label>
                  <select
                    name="productType"
                    value={form.productType}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="">Select Product</option>3
                    <option value="Electrical Panel">Electrical Panel</option>
                    <option value="Air Compressor">Air Compressor</option>
                    <option value="Water Cooler">Water Cooler</option>
                    <option value="Fuel Dispenser">Fuel Dispenser</option>
                    <option value="Uniform">Uniform</option>
                    <option value="First Safety">First Safety</option>
                    <option value="Lights">Lights</option>
                    <option value="Generator">Generator</option>
                    <option value="Testing Kit">Testing Kit</option>
                    <option value="Security Device">Security Device</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* 2. Dynamic Variant Dropdown */}
                {form.productType && (
                  <div className="animate-fade-in">
                    <label className="text-[9px] font-black text-[#B8860B] uppercase mb-1 block">Specific Variant</label>
                    <select
                      name="productVariant"
                      value={form.productVariant}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="">Select Variant</option>

                      {form.productType === "Electrical Panel" && (
                        <>
                          <option value="63 AMP">63 AMP</option>
                          <option value="100 AMP">100 AMP</option>
                          <option value="125 AMP">125 AMP</option>
                        </>
                      )}

                      {form.productType === "Air Compressor" && (
                        <>
                          <option value="1 HP">1 HP</option>
                          <option value="2 HP">2 HP</option>
                          <option value="3 HP">3 HP</option>
                        </>
                      )}

                      {form.productType === "Water Cooler" && (
                        <>
                          <option value="40/80 SS">40L Storage / 80L Cooling (Small RO)</option>
                          <option value="60/120 SS">60L Storage / 120L Cooling (Standard)</option>
                          <option value="150/150 SS">150L Storage / 150L Cooling (Heavy Duty)</option>
                          <option value="Drinking Fountain">SS Drinking Water Fountain (Tap Type)</option>
                          <option value="Online Chiller">Online Water Chiller (High Flow)</option>
                          <option value="RO + Cooler Combo">Industrial RO + Water Cooler Integrated</option>
                        </>
                      )}

                    </select>
                  </div>
                )}
              </div>
            )}

            {/* Lead Status */}
            <div>
              <label className={labelStyle}>Priority</label>
              <select name="leadStatus" value={form.leadStatus} onChange={handleChange} className={inputStyle}>
                <option value="">Select Priority</option>
                <option>Hot</option>
                <option>Warm</option>
                <option>Cold</option>
                <option>Not Interested</option>
                <option>On Hold</option>
              </select>
            </div>

            {/* Follow-up Date */}
            <div>
              <label className={labelStyle}>Follow-up Date</label>
              <input type="date" name="followUpDate" value={form.followUpDate} onChange={handleChange} className={inputStyle} />
            </div>

            {/* Follow-up Time */}
            <div className="md:col-span-1">
              <label className={labelStyle}>Follow-up Time</label>
              <input type="text" name="followUpTime" value={form.followUpTime} onChange={handleChange} placeholder="11:30 AM" className={inputStyle} />
            </div>

            {/* Remarks */}
            <div className="col-span-1 md:col-span-2">
              <label className={labelStyle}>Remarks</label>
              <textarea
                name="remarks"
                value={form.remarks}
                onChange={handleChange}
                rows="2"
                className="w-full bg-[#F9FAFB] border border-gray-200 rounded-lg px-3 py-2 text-xs font-bold text-gray-700 outline-none focus:border-[#D4AF37] resize-none"
                placeholder="Notes..."
              />
            </div>
          </div>
        </div>

        {/* FOOTER - Sticky */}
        <div className="px-6 py-4 border-t border-gray-50 flex justify-end gap-3 bg-white rounded-b-3xl shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2 text-[10px] font-black uppercase text-gray-400 hover:text-red-600 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-8 py-2.5 text-[10px] font-black uppercase tracking-widest text-white bg-black hover:bg-[#D4AF37] rounded-xl shadow-lg transition-all active:scale-95"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeadFormModal;