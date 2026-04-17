const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee", 
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },

  // ✅ CHANGE HERE
  punchInTime: {
    type: String,
  },
  punchOutTime: {
    type: String,
  },
   isLate: {
    type: Boolean,
    default: false,
  },
  lateReason: {
    type: String,
  },
  lateStatus: {
    type: String,
    enum: ["none", "pending", "approved", "rejected"],
    default: "none",
  },

}, {
  timestamps: true
});

module.exports = mongoose.model("Attendance", attendanceSchema);