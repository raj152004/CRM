const Leave = require("../models/Leave");
const Attendance = require("../models/Attendance");
const Employee= require("../models/Employee")

// ✅ GET ALL REQUESTS (Leave + Half Day + Late)
exports.getAllRequests = async (req, res) => {
  try {
    // Leave + Half Day (same collection)
    const leaves = await Leave.find().sort({ createdAt: -1 });

    // Late Requests (Attendance me)
    // const lateRequests = await Attendance.find({
    //   lateStatus: { $in: ["pending"] },
    // }).sort({ createdAt: -1 });
    const lateRequests = await Attendance.find({
  lateStatus: { $in: ["pending", "approved", "rejected"] },
}).sort({ createdAt: -1 });

    res.status(200).json({
      leaves,
      lateRequests,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// ✅ UPDATE Leave / Half Day Status
exports.updateLeaveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // Approved / Rejected

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({ msg: "Invalid status" });
    }

    const leave = await Leave.findById(id);

    if (!leave) {
      return res.status(404).json({ msg: "Leave not found" });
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

// ✅ UPDATE Late Request Status
exports.updateLateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { lateStatus } = req.body; // approved / rejected

    if (!["approved", "rejected"].includes(lateStatus)) {
      return res.status(400).json({ msg: "Invalid status" });
    }

    const attendance = await Attendance.findById(id);

    if (!attendance) {
      return res.status(404).json({ msg: "Record not found" });
    }

    attendance.lateStatus = lateStatus;
    await attendance.save();

    res.status(200).json({
      msg: `Late request ${lateStatus}`,
      attendance,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllTickets = async (req, res) => {
  try {
    const employees = await Employee.find({
      tickets: { $exists: true, $not: { $size: 0 } } // 👈 only employees with tickets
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
