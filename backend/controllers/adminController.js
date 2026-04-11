const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Leave = require("../models/Leave");
const Employee = require("../models/Employee");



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
module.exports = { addEmployee,updateLeaveStatus };
