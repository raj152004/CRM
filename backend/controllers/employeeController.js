// controllers/employeeController.js
const Employee = require("../models/Employee");
const Task = require("../models/Task");

exports.getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().select("-password");
    res.status(200).json(employees);
  } catch (err) {
    res.status(500).json({ message: "Failed to get employees", error: err.message });
  }
};

exports.getEmployeePerformance = async (req, res) => {
  try {
    const employees = await Employee.find();

    const performance = await Promise.all(
      employees.map(async (emp) => {
        const totalTasks = await Task.countDocuments({ assignedTo: emp._id });
        const completed = await Task.countDocuments({ assignedTo: emp._id, status: "completed" });
        const pending = await Task.countDocuments({ assignedTo: emp._id, status: "pending" });
        const delayed = await Task.countDocuments({ assignedTo: emp._id, status: "delayed" });

        return {
          employeeId: emp._id,
          employeeName: emp.name,
          totalTasks,
          completed,
          pending,
          delayed,
        };
      })
    );

    res.json({ performance });
  } catch (err) {
    console.error("Error in /api/employees/performance:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.employeesCount = async (req, res) => {
  try {
    const count = await Employee.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
}

exports.deleteEmployees = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: "Employee not found" });

    await emp.deleteOne(); // ✅ Use this instead of remove()
    res.json({ message: "Employee deleted" });
  } catch (err) {
    console.error("Delete employee error:", err);
    res.status(500).json({ message: "Server error" });
  }
}


exports.getUpcomingBirthdays = async (req, res) => {
  try {
    const today = new Date();
    const next7Days = new Date();
    next7Days.setDate(today.getDate() + 7);

    const employees = await Employee.find({
      dob: { $ne: null },
    }).select("name dob");

    const result = [];

    employees.forEach((emp) => {
      const dob = new Date(emp.dob);

      // current year birthday
      const thisYearDob = new Date(
        today.getFullYear(),
        dob.getMonth(),
        dob.getDate()
      );

      // check if within 7 days
      if (thisYearDob >= today && thisYearDob <= next7Days) {
        result.push({
          name: emp.name,
          date: `${thisYearDob.getDate()} ${thisYearDob.toLocaleString("en-US", { month: "short" })}`,
        });
      }
    });

    res.json(result);

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// raiseTicket

exports.raiseTicket = async (req, res) => {
  try {
    const { title, comment } = req.body;

    const employee = await Employee.findById(req.user.id);

    employee.tickets.push({ title, comment });

    await employee.save();

    res.status(201).json({
      msg: "Ticket raised successfully",
      tickets: employee.tickets,
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getMyTickets = async (req, res) => {
  try {
    const employee = await Employee.findById(req.user.id);

    res.json(employee.tickets);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// exports.getAllTickets = async (req, res) => {
//   try {
//     const employees = await Employee.find().select("name email tickets");

//     res.json(employees);
//   } catch (err) {
//     res.status(500).json({ msg: err.message });
//   }
// };

// exports.updateTicketStatus = async (req, res) => {
//   try {
//     const { empId, ticketId } = req.params;
//     const { status } = req.body;

//     const employee = await Employee.findById(empId);
   
//     const ticket = employee.tickets.id(ticketId);

//     if (!ticket) {
//       return res.status(404).json({ msg: "Ticket not found" });
//     }

//     ticket.status = status;

//     await employee.save();

//     res.json({
//       msg: "Status updated",
//       ticket,
//     });
//   } catch (err) {
//     res.status(500).json({ msg: err.message });
//   }
// };