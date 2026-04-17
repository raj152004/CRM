const mongoose = require("mongoose");

const leadHistorySchema = new mongoose.Schema(
  {
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
    },

    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
    },

    callStatus: String,
    leadStage: String,
    leadStatus: String,
    remarks: String,
    followUpDate: Date,
    followUpTime: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("LeadHistory", leadHistorySchema);