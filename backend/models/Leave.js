const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema({
  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true,
  },
  name: String,
  email: String,
  department: String,

  reason: {
    type: String,
    required: true,
  },

  type: {
    type: String,
    enum: ["Leave", "Half Day"],
    required: true,
  },

  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending", 
  },
 createdByRole: {
    type: String,
    enum: ["employee", "HR"],
    required: true
  },
  date: {
    type: Date,
    default: Date.now,
  }

}, { timestamps: true });

module.exports = mongoose.model("Leave", leaveSchema);