const Leave = require("../models/Leave");
const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");

// 1. GET ALL REQUESTS
exports.getAllRequests = async (req, res) => {
  try {
    const leaves = await Leave.find().sort({ createdAt: -1 });
    const lateRequests = await Attendance.find({
      lateStatus: { $in: ["pending", "approved", "rejected"] },
    }).sort({ createdAt: -1 });

    // Merging for frontend
    const formattedLeaves = leaves.map(l => ({
      ...l._doc,
      type: l.type || "Leave",
      employeeName: l.employeeName || "User",
      status: l.status
    }));

    const formattedLate = lateRequests.map(late => ({
      ...late._doc,
      type: "Late Entry",
      employeeName: late.name || "User",
      status: late.lateStatus
    }));

    res.status(200).json([...formattedLeaves, ...formattedLate]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 2. UPDATE Leave Status
exports.updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json({ msg: `Leave ${status}`, leave });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. UPDATE Late Status
exports.updateLateStatus = async (req, res) => {
  try {
    const { lateStatus } = req.body;
    const attendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      { lateStatus },
      { new: true }
    );
    res.json({ msg: `Late request ${lateStatus}`, attendance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4. GET Tickets (Baki functions as it is)
exports.getAllTickets = async (req, res) => {
  try {
    const employees = await Employee.find({
      tickets: { $exists: true, $not: { $size: 0 } }
    }).select("name email tickets");
    res.json(employees);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.updateTicketStatus = async (req, res) => {
  try {
    const { empId, ticketId } = req.params;
    const { status } = req.body;
    const employee = await Employee.findById(empId);
    const ticket = employee.tickets.id(ticketId);
    if (!ticket) return res.status(404).json({ msg: "Ticket not found" });
    ticket.status = status;
    await employee.save();
    res.json({ msg: "Status updated", ticket });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.updateTicketStatus = async (req, res) => {
  try {
    const { empId, ticketId } = req.params;
    const { status } = req.body;

    const employee = await Employee.findById(empId);
   
    const ticket = employee.tickets.id(ticketId);

    if (!ticket) {
      return res.status(404).json({ msg: "Ticket not found" });
    }

    ticket.status = status;

    await employee.save();

    res.json({
      msg: "Status updated",
      ticket,
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// controllers/noticeController.js
const Notice = require("../models/Notice");

// ✅ HR → Create Notice
exports.createNotice = async (req, res) => {
  try {
    if (req.user.role !== "HR") {
      return res.status(403).json({ message: "Only HR can create notice" });
    }

    const { title, message } = req.body;

    const notice = new Notice({
      title,
      message,
      createdBy: req.user.id,
    });

    await notice.save();

    res.status(201).json({
      message: "Notice created successfully",
      notice,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Employee → Get All Notices
exports.getAllNotices = async (req, res) => {
  try {
    const notices = await Notice.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: notices.length,
      notices,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};