const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");
const moment = require("moment");

// POST /api/attendance/mark-in
// exports.markIn = async (req, res) => {
//   const employeeId = req.user.id;
//   const date = moment().format("YYYY-MM-DD");
//   const loginTime = moment().format("HH:mm:ss");

//   try {
//     // Check if already marked in
//     const existing = await Attendance.findOne({ employee: employeeId, date });
//     if (existing) {
//       return res.status(200).json({ msg: "Already marked in." });
//     }

//     // Get employee details
//     const employee = await Employee.findById(employeeId);
//     if (!employee) {
//       return res.status(404).json({ msg: "Employee not found" });
//     }

//     const attendance = new Attendance({
//       employee: employeeId,
//       name: employee.name,
//       email: employee.email,
//       date,
//       loginTime,
//     });

//     await attendance.save();
//     res.status(201).json({
//   msg: "Login time recorded",
//   status: "Present",
//   attendance
// });
   
//   } catch (err) {
//     console.error("Error saving attendance:", err);
//     res.status(500).json({ error: err.message });
//   }
// };
exports.punchIn = async (req, res) => {
  const employeeId = req.user.id;
  const date = moment().format("YYYY-MM-DD");
  const punchInTime = moment().format("HH:mm:ss");

  try {
    const existing = await Attendance.findOne({ employee: employeeId, date });

    if (existing) {
      return res.status(200).json({
        msg: "Already punched in",
        punchInTime: existing.punchInTime,
      });
    }

    const employee = await Employee.findById(employeeId);

    const attendance = new Attendance({
      employee: employeeId,
      name: employee.name,
      email: employee.email,
      date,
      punchInTime,
    });

    await attendance.save();

    res.status(201).json({
      msg: "Punch In recorded",
      punchInTime,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/attendance/mark-out

// exports.markOut = async (req, res) => {
//   const employeeId = req.user.id;
//   const date = moment().format("YYYY-MM-DD");
//   const logoutTime = moment(); // store as moment object

//   try {
//     const attendance = await Attendance.findOne({ employee: employeeId, date });

//     if (!attendance) {
//       return res.status(404).json({ msg: "No attendance record found for today" });
//     }

//     if (attendance.logoutTime) {
//       return res.status(200).json({ msg: "Already marked out" });
//     }

//     // Parse existing login time
//     const loginTime = moment(attendance.loginTime, "HH:mm:ss");

//     // Calculate total hours worked
//     const duration = moment.duration(logoutTime.diff(loginTime));
//     const hoursWorked = duration.asHours();

//     // Determine status
//     let status = "Absent";
//     if (hoursWorked >= 7.5) {
//       status = "Present";
//     } else if (hoursWorked >= 4) {
//       status = "Half Day";
//     }

//     // Save logout time, hours, and status
//     attendance.logoutTime = logoutTime.format("HH:mm:ss");
//     attendance.hoursWorked = hoursWorked.toFixed(2);
//     attendance.status = status;

//     await attendance.save();

//     res.status(200).json({
//       msg: "Logout time recorded",
//       attendance,
//       status,
//       hoursWorked: hoursWorked.toFixed(2),
//     });

//   } catch (err) {
//     console.error("Error marking out:", err);
//     res.status(500).json({ error: err.message });
//   }
// };
exports.punchOut = async (req, res) => {
  const employeeId = req.user.id;
  const date = moment().format("YYYY-MM-DD");
  const punchOutTime = moment().format("HH:mm:ss");

  try {
    const attendance = await Attendance.findOne({
      employee: employeeId,
      date,
    });

    if (!attendance) {
      return res.status(404).json({
        msg: "Please punch in first",
      });
    }

    if (attendance.punchOutTime) {
      return res.status(200).json({
        msg: "Already punched out",
        punchOutTime: attendance.punchOutTime,
      });
    }

    attendance.punchOutTime = punchOutTime;

    await attendance.save();

    res.status(200).json({
      msg: "Punch Out recorded",
      punchOutTime,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.getStatus = async (req, res) => {
  const employeeId = req.user.id;
  const date = moment().format("YYYY-MM-DD");

  const attendance = await Attendance.findOne({
    employee: employeeId,
    date,
  });

  if (!attendance) {
    return res.json({ punchedIn: false, status: "Absent" });
  }

  res.json({
    punchedIn: !!attendance.punchInTime,
    status: attendance.status || "Present",
  });
};


// GET /api/attendance/all (Admin only)
exports.getAll = async (req, res) => {
  try {
    const attendanceRecords = await Attendance.find().sort({ date: -1 });
    res.status(200).json(attendanceRecords);
  } catch (err) {
    console.error("Error fetching attendance:", err);
    res.status(500).json({ error: err.message });
  }
};

// exports.applyLateRequest = async (req, res) => {
//   try {
//     const { reason } = req.body;
//     const date = moment().format("YYYY-MM-DD");

//     if (!reason) {
//       return res.status(400).json({ msg: "Reason is required" });
//     }

    

//     let attendance = await Attendance.findOne({
//       employee: req.user.id,
//       date,
//     });

    
//     if (!attendance) {
//       attendance = await Attendance.create({
//         employee: req.user.id,
//         date,
//         isLate: true,
//         lateReason: reason,
//         lateStatus: "pending",
//       });
//     } else {
//       attendance.isLate = true;
//       attendance.lateReason = reason;
//       attendance.lateStatus = "pending";
//       await attendance.save();
//     }

//     res.json({ msg: "Late request sent", attendance });

//   } catch (err) {
//     res.status(500).json({ msg: err.message });
//   }
// };
exports.applyLateRequest = async (req, res) => {
  try {
    const { reason } = req.body;
    const date = moment().format("YYYY-MM-DD");

    if (!reason) {
      return res.status(400).json({ msg: "Reason is required" });
    }

    let attendance = await Attendance.findOne({
      employee: req.user.id,
      date,
    });

    if (!attendance) {
      // YAHAN FIX KIYA HAI: Employee ka data fetch kiya taaki name/email mil sake
      const employee = await Employee.findById(req.user.id);

      attendance = await Attendance.create({
        employee: req.user.id,
        name: employee.name,     // ADDED: Name required by schema
        email: employee.email,   // ADDED: Email required by schema
        date,
        isLate: true,
        lateReason: reason,
        lateStatus: "pending",
      });
    } else {
      attendance.isLate = true;
      attendance.lateReason = reason;
      attendance.lateStatus = "pending";
      await attendance.save();
    }

    res.json({ msg: "Late request sent", attendance });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
exports.getMyLateRequests = async (req, res) => {
  const data = await Attendance.find({
    employee: req.user.id,
    isLate: true,
  }).sort({ createdAt: -1 });

  res.json(data);
};

exports.updateLateStatus = async (req, res) => {
  const { status } = req.body;

  const attendance = await Attendance.findByIdAndUpdate(
    req.params.id,
    { lateStatus: status },
    { new: true, runValidators: true }
  );

  res.json({
    msg: `Late ${status}`,
    attendance,
  });
};
