const Employee = require("../models/Employee");
const Leave = require("../models/Leave");
exports.applyLeave = async (req, res) => {
  const employeeId = req.user.id;
  const { reason } = req.body;

  try {
    if (!reason) {
      return res.status(400).json({ msg: "Reason is required" });
    }

    const employee = await Employee.findById(employeeId);

    const leave = new Leave({
      employee: employeeId,
      name: employee.name,
      email: employee.email,
      department: employee.department,
      createdByRole: employee.role ,
      reason,
      type: "Leave", 
    });

    await leave.save();

    res.status(201).json({
      msg: "Leave request sent",
      leave,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.applyHalfDay = async (req, res) => {
  const employeeId = req.user.id;
        const { reason } = req.body;


  try {
    if (!reason) {
      return res.status(400).json({ msg: "Reason is required" });
    }
    const employee = await Employee.findById(employeeId);


    const leave = new Leave({
      employee: employeeId,
      name: employee.name,
      email: employee.email,
      department: employee.department,
      createdByRole: employee.role ,
      reason,
      type: "Half Day", //  Half Day
    });

    await leave.save();

    res.status(201).json({
      msg: "Half Day request sent",
      leave,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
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