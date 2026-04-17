import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const LeadFormModal = ({ open, onClose, lead, onUpdate }) => {
  const [form, setForm] = useState({});

  useEffect(() => {
    if (lead) {
      setForm({
        leadType: lead.leadType || "",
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
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!form.leadType || !form.leadStatus) {
   toast.error("Please select Lead Type and Lead Status");
   return;
}

    const payload = {
      leadId: lead._id,
      leadType: form.leadType,
      callStatus: form.callStatus,
      leadStage: form.leadStage,
      leadStatus: form.leadStatus,
      followUpDate: form.followUpDate,
      followUpTime: form.followUpTime,
      // remarks: lead.description || "",
      remarks: form.remarks
    };

    console.log("Sending Data:", payload); // ✅ debug

    const res = await axios.put(
      "/api/lead/update-lead",
      payload,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    console.log("Response:", res.data); // ✅ debug

    toast.success("Lead Updated 🚀");
    onUpdate();
    onClose();

  } catch (err) {
    console.error("ERROR:", err.response?.data || err.message);
    toast.error("Update failed ❌");
  }
};
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

      {/* MODAL BOX */}
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#D4AF37]/30">

        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-lg font-black text-gray-800 uppercase">
            Update <span className="text-[#D4AF37]">Lead</span>
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 text-xl"
          >
            ✕
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">

          {/* GRID */}
          <div className="grid grid-cols-2 gap-4">

            {/* Lead Type */}
            <div>
              <label className="text-xs font-bold text-gray-600">
                Lead Type
              </label>
              <select
                name="leadType"
                value={form.leadType}
                onChange={handleChange}
                className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37] outline-none"
              >
                <option value="">Select</option>
                <option>Fuel Order</option>
                <option>Lubricant / Oil</option>
                <option>New Business Inquiry</option>
                <option>Credit / Account Request</option>
                <option>Complaint / Issue</option>
                <option>General Inquiry</option>
              </select>
            </div>

            {/* Call Status */}
            <div>
              <label className="text-xs font-bold text-gray-600">
                Call Status
              </label>
              <select
                name="callStatus"
                value={form.callStatus}
                onChange={handleChange}
                className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37]"
              >
                <option value="">Select</option>
                <option>Not Called Yet</option>
                <option>Connected</option>
                <option>Not Answered</option>
                <option>Busy</option>
                <option>Switch Off</option>
                <option>Wrong Number</option>
                <option>Call Back Later</option>
              </select>
            </div>

            {/* Lead Stage */}
            <div>
              <label className="text-xs font-bold text-gray-600">
                Lead Stage
              </label>
              <select
                name="leadStage"
                value={form.leadStage}
                onChange={handleChange}
                className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37]"
              >
                <option value="">Select</option>
                <option>New</option>
                <option>Contacted</option>
                <option>Requirement Understood</option>
                <option>Follow-up Needed</option>
                <option>Order Confirmed</option>
                <option>Closed Won</option>
                <option>Closed Lost</option>
              </select>
            </div>

            {/* Lead Status */}
            <div>
              <label className="text-xs font-bold text-gray-600">
                Lead Status
              </label>
              <select
                name="leadStatus"
                value={form.leadStatus}
                onChange={handleChange}
                className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37]"
              >
                <option value="">Select</option>
                <option>Hot</option>
                <option>Warm</option>
                <option>Cold</option>
                <option>Not Interested</option>
                <option>On Hold</option>
              </select>
            </div>

            {/* Follow-up Date */}
            <div>
              <label className="text-xs font-bold text-gray-600">
                Follow-up Date
              </label>
              <input
                type="date"
                name="followUpDate"
                value={form.followUpDate}
                onChange={handleChange}
                className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>

            {/* Follow-up Time */}
            <div>
              <label className="text-xs font-bold text-gray-600">
                Follow-up Time
              </label>
              <input
                type="text"
                name="followUpTime"
                value={form.followUpTime}
                onChange={handleChange}
                placeholder="11:30 AM"
                className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>
          </div>

          {/* Remarks */}
          <div>
            <label className="text-xs font-bold text-gray-600">
              Remarks
            </label>
            <textarea
              name="remarks"
              value={form.remarks}
              onChange={handleChange}
              rows="3"
              placeholder="Enter conversation details..."
              className="mt-1 w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#D4AF37]"
            />
          </div>
        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t bg-gray-50 rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-5 py-2 text-sm font-bold text-white bg-[#D4AF37] rounded-lg hover:bg-[#b8962e] shadow-md"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeadFormModal;