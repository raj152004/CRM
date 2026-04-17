const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Leave = require("../models/Leave");
const Employee = require("../models/Employee");
const Attendance = require("../models/Attendance");



// POST /api/admin/add-employee
const addEmployee = async (req, res) => {
  const { name, email, password ,role,department} = req.body;

  try {
    // Check for existing user
    const existingUser = await Employee.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Employee already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newEmployee = new Employee({
      name,
      email,
      password: hashedPassword,
      role,
      department,
    });

    await newEmployee.save();

    res.status(201).json({ message: "Employee created successfully" });
  } catch (err) {
    console.error("Error adding employee:", err);
    res.status(500).json({ message: "Server error" });
  }
};
const updateLeaveStatus = async (req, res) => {
  const { id } = req.params; // leave id
  const { status } = req.body; // Approved / Rejected

  try {
    console.log("ID:", req.params.id);
    const leave = await Leave.findById(id);
    console.log(leave)


    if (!leave) {
      return res.status(404).json({ msg: "Request not found" });
    }

    leave.status = status;

    await leave.save();

    res.status(200).json({
      msg: `Leave ${status}`,
      leave,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAdminRequests = async (req, res) => {
  try {
    // ✅ ONLY HR REQUESTS
    const leaves = await Leave.find({
      createdByRole: "HR"
    }).sort({ createdAt: -1 });

    const lateRequests = await Attendance.find({
      createdByRole: "HR",
      lateStatus: { $in: ["pending", "approved", "rejected"] },
    }).sort({ createdAt: -1 });

    // Format leaves
    const formattedLeaves = leaves.map(l => ({
      ...l._doc,
      type: l.type || "Leave",
      employeeName: l.name || "HR",
      status: l.status
    }));

    // Format late
    const formattedLate = lateRequests.map(late => ({
      ...late._doc,
      type: "Late Entry",
      employeeName: late.name || "HR",
      status: late.lateStatus
    }));

    res.status(200).json([...formattedLeaves, ...formattedLate]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// exports.updateAdminLeaveStatus = async (req, res) => {
//   try {
//     const { status } = req.body;

//     const leave = await Leave.findById(req.params.id);

//     if (!leave) {
//       return res.status(404).json({ msg: "Leave not found" });
//     }

//     // ❌ Admin only HR requests approve kare
//     if (leave.createdByRole !== "HR") {
//       return res.status(403).json({ msg: "Only HR requests allowed" });
//     }

//     leave.status = status;
//     await leave.save();

//     res.json({ msg: `Leave ${status} by Admin`, leave });

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

const updateAdminLateStatus = async (req, res) => {
  try {
    const { lateStatus } = req.body;

    const attendance = await Attendance.findById(req.params.id);

    if (!attendance) {
      return res.status(404).json({ msg: "Request not found" });
    }

    // ❌ Only HR requests
    if (attendance.createdByRole !== "HR") {
      return res.status(403).json({ msg: "Only HR requests allowed" });
    }

    attendance.lateStatus = lateStatus;
    await attendance.save();

    res.json({ msg: `Late request ${lateStatus} by Admin`, attendance });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// module.exports = { addEmployee,updateLeaveStatus };
module.exports = {
  addEmployee,
  updateLeaveStatus,
  getAdminRequests,
  updateAdminLateStatus
};
