// const Attendance = require("../models/Attendance");
// const Employee = require("../models/Employee");
// const moment = require("moment");

// exports.punchIn = async (req, res) => {
//   const employeeId = req.user.id;
//   const date = moment().format("YYYY-MM-DD");
//   const punchInTime = moment().format("HH:mm:ss");

//   try {
//     const existing = await Attendance.findOne({ employee: employeeId, date });

//     if (existing) {
//       return res.status(200).json({
//         msg: "Already punched in",
//         punchInTime: existing.punchInTime,
//       });
//     }

//     const employee = await Employee.findById(employeeId);

//     const attendance = new Attendance({
//       employee: employeeId,
//       name: employee.name,
//       email: employee.email,
//       date,
//       punchInTime,
//     });

//     await attendance.save();

//     res.status(201).json({
//       msg: "Punch In recorded",
//       punchInTime,
//     });

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// exports.punchOut = async (req, res) => {
//   const employeeId = req.user.id;
//   const date = moment().format("YYYY-MM-DD");
//   const punchOutTime = moment().format("HH:mm:ss");

//   try {
//     const attendance = await Attendance.findOne({
//       employee: employeeId,
//       date,
//     });

//     if (!attendance) {
//       return res.status(404).json({
//         msg: "Please punch in first",
//       });
//     }

//     if (attendance.punchOutTime) {
//       return res.status(200).json({
//         msg: "Already punched out",
//         punchOutTime: attendance.punchOutTime,
//       });
//     }

//     attendance.punchOutTime = punchOutTime;

//     await attendance.save();

//     res.status(200).json({
//       msg: "Punch Out recorded",
//       punchOutTime,
//     });

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // exports.getStatus = async (req, res) => {
// //   const employeeId = req.user.id;
// //   const date = moment().format("YYYY-MM-DD");

// //   const attendance = await Attendance.findOne({
// //     employee: employeeId,
// //     date,
// //   });

// //   if (!attendance) {
// //     return res.json({ punchedIn: false, status: "Absent" });
// //   }

// //   res.json({
// //     punchedIn: !!attendance.punchInTime,
// //     status: attendance.status || "Present",
// //   });
// // };

// exports.getStatus = async (req, res) => {
//   try {
//     const employeeId = req.user.id;
//     const date = moment().format("YYYY-MM-DD");

//     const attendance = await Attendance.findOne({
//       employee: employeeId,
//       date,
//     });

//     // Agar koi record nahi hai
//     if (!attendance) {
//       return res.json({ 
//         punchedIn: false, 
//         lateStatus: null,
//         halfDayStatus: null,
//         leaveStatus: null
//       });
//     }

//     res.json({
//       punchedIn: !!attendance.punchInTime,
//       lateStatus: attendance.lateStatus || null,
//       // YE DO NAYI FIELDS ADD KI HAIN
//       halfDayStatus: attendance.halfDayStatus || null, 
//       leaveStatus: attendance.leaveStatus || null,
//       isLate: attendance.isLate || false
//     });
    
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // GET /api/attendance/all (Admin only)
// exports.getAll = async (req, res) => {
//   try {
//     const attendanceRecords = await Attendance.find().sort({ date: -1 });
//     res.status(200).json(attendanceRecords);
//   } catch (err) {
//     console.error("Error fetching attendance:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // exports.applyLateRequest = async (req, res) => {
// //   try {
// //     const { reason } = req.body;
// //     const date = moment().format("YYYY-MM-DD");

// //     if (!reason) {
// //       return res.status(400).json({ msg: "Reason is required" });
// //     }

    

// //     let attendance = await Attendance.findOne({
// //       employee: req.user.id,
// //       date,
// //     });

    
// //     if (!attendance) {
// //       attendance = await Attendance.create({
// //         employee: req.user.id,
// //         date,
// //         isLate: true,
// //         lateReason: reason,
// //         lateStatus: "pending",
// //       });
// //     } else {
// //       attendance.isLate = true;
// //       attendance.lateReason = reason;
// //       attendance.lateStatus = "pending";
// //       await attendance.save();
// //     }

// //     res.json({ msg: "Late request sent", attendance });

// //   } catch (err) {
// //     res.status(500).json({ msg: err.message });
// //   }
// // };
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
//       // YAHAN FIX KIYA HAI: Employee ka data fetch kiya taaki name/email mil sake
//       const employee = await Employee.findById(req.user.id);

//       attendance = await Attendance.create({
//         employee: req.user.id,
//         name: employee.name,     // ADDED: Name required by schema
//         email: employee.email,   // ADDED: Email required by schema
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
// exports.getMyLateRequests = async (req, res) => {
//   const data = await Attendance.find({
//     employee: req.user.id,
//     isLate: true,
//   }).sort({ createdAt: -1 });

//   res.json(data);
// };

// exports.updateLateStatus = async (req, res) => {
//   const { status } = req.body;

//   const attendance = await Attendance.findByIdAndUpdate(
//     req.params.id,
//     { lateStatus: status },
//     { new: true, runValidators: true }
//   );

//   res.json({
//     msg: `Late ${status}`,
//     attendance,
//   });
// };


const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");
const Report=require("../models/reportModel")
const moment = require("moment");

exports.punchIn = async (req, res) => {
  const employeeId = req.user.id;
  const date = moment().format("YYYY-MM-DD");
  const punchInTime = moment().format("HH:mm:ss");

  try {
    let existing = await Attendance.findOne({ employee: employeeId, date });

    if (existing) {
      // ✅ NAYA LOGIC: Agar pehle se Punch Out ho chuka hai, toh dubara Punch In nahi hoga
      if (existing.punchOutTime) {
        return res.status(400).json({
          msg: "Shift completed for today. Cannot punch in again.",
          punchedOut: true
        });
      }

      // Agar pehle se sach mein punch in time hai, tabhi Already Punched In bolo
      if (existing.punchInTime) {
        return res.status(200).json({
          msg: "Already punched in",
          punchInTime: existing.punchInTime,
        });
      } else {
        // Agar record hai (Late request ki wajah se), par punch in time nahi hai
        // Toh simply time update kar do
        existing.punchInTime = punchInTime;
        await existing.save();
        return res.status(200).json({
          msg: "Punch In recorded successfully",
          punchInTime,
        });
      }
    }

    // Agar koi record nahi hai (Normal time pe aaya)
    const employee = await Employee.findById(employeeId);
    const attendance = new Attendance({
      employee: employeeId,
      name: employee.name,
      email: employee.email,
      date,
      punchInTime,
    });

    await attendance.save();
    res.status(201).json({ msg: "Punch In recorded", punchInTime });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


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

// ✅ UPDATE: Duplicate hata diya, aur punchedOut state add kar di
exports.getStatus = async (req, res) => {
  try {
    const employeeId = req.user.id;
    const date = moment().format("YYYY-MM-DD");

    const attendance = await Attendance.findOne({
      employee: employeeId,
      date,
    });

    // Agar koi record nahi hai
    if (!attendance) {
      return res.json({ 
        punchedIn: false, 
        punchedOut: false, // <-- NAYA ADD KIYA
        lateStatus: null,
        halfDayStatus: null,
        leaveStatus: null,
        isLate: false
      });
    }

    res.json({
      punchedIn: !!attendance.punchInTime,
      punchedOut: !!attendance.punchOutTime, // <-- NAYA ADD KIYA (Agar punch out time hai, matlab shift khatam)
      lateStatus: attendance.lateStatus || null,
      halfDayStatus: attendance.halfDayStatus || null, 
      leaveStatus: attendance.leaveStatus || null,
      isLate: attendance.isLate || false
    });
    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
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
      // Employee ka data fetch kiya taaki name/email mil sake
      const employee = await Employee.findById(req.user.id);

      attendance = await Attendance.create({
        employee: req.user.id,
        name: employee.name,     
        email: employee.email,   
        date,
        isLate: true,
        lateReason: reason,
        createdByRole: employee.role,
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

// ✅ PERFECT LOGOUT VALIDATION
exports.checkLogoutStatus = async (req, res) => {
  try {
    const employeeId = req.user.id;
    // Aapke schema ke hisaab se date string format (YYYY-MM-DD)
    const dateString = moment().format("YYYY-MM-DD"); 

    // 1. PUNCH OUT CHECK (Isme field ka naam 'employee' hai)
    const attendance = await Attendance.findOne({ employee: employeeId, date: dateString });
    const isPunchedOut = attendance ? !!attendance.punchOutTime : false;

    // 2. REPORT CHECK (🔥 YAHAN GALTI THI: Field ka naam 'user' hai, 'employee' nahi)
    const report = await Report.findOne({ user: employeeId, date: dateString });
    const isReportSubmitted = !!report;

    // --- Faisla (Decision) ---
    if (!isPunchedOut && !isReportSubmitted) {
      return res.json({ 
        canLogout: false, 
        message: "Please Punch Out and submit your Daily Report before leaving." 
      });
    }

    if (!isPunchedOut) {
      return res.json({ 
        canLogout: false, 
        message: "You haven't Punched Out yet. Please Punch Out first." 
      });
    }

    if (!isReportSubmitted) {
      return res.json({ 
        canLogout: false, 
        message: "Your Daily Work Report is missing. Please submit it." 
      });
    }

    // Sab theek hai, Logout Allow karo!
    res.json({ canLogout: true });

  } catch (err) {
    console.error("Logout Validation Error:", err);
    res.status(500).json({ error: "Server error during logout check." });
  }
};