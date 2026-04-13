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
  tickets: [
      {
        title: String,
        comment: String,
        status: {
          type: String,
          enum: ["open", "in-progress", "closed"],
          default: "open",
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
}, { timestamps: true });

module.exports = mongoose.model("Employee", employeeSchema);

// const [empRes, taskRes, recentTaskRes, perfRes] = await Promise.all([
//           axios.get("/employees/count", { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: { count: 0 } })),
//           axios.get("/tasks/count", { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: { count: 0 } })),
//           axios.get("/tasks/recent", { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: [] })),
//           axios.get("/employees/performance", { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: { performance: [] } }))
//         ]);