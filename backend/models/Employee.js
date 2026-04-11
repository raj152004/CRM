// models/Employee.js
const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
   dob: {
      type: Date,   
    },
  department: { type: String, enum: ["Sales", "Marketing", "IT"], default: "Sales"},
  role: { type: String, enum: ["admin",  "HR", "employee"], default: "employee" },
}, { timestamps: true });

module.exports = mongoose.model("Employee", employeeSchema);
