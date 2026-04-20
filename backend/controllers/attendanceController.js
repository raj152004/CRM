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
      if (existing.punchOutTime) {
        return res.status(400).json({
          msg: "Shift completed for today. Cannot punch in again.",
          punchedOut: true
        });
      }

      if (existing.punchInTime) {
        return res.status(200).json({
          msg: "Already punched in",
          punchInTime: existing.punchInTime,
        });
      } else {
        existing.punchInTime = punchInTime;
        await existing.save();
        return res.status(200).json({
          msg: "Punch In recorded successfully",
          punchInTime,
        });
      }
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

exports.getStatus = async (req, res) => {
  try {
    const employeeId = req.user.id;
    const date = moment().format("YYYY-MM-DD");

    const attendance = await Attendance.findOne({
      employee: employeeId,
      date,
    });

    if (!attendance) {
      return res.json({ 
        punchedIn: false, 
        punchedOut: false, 
        lateStatus: null,
        halfDayStatus: null,
        leaveStatus: null,
        isLate: false
      });
    }

    res.json({
      punchedIn: !!attendance.punchInTime,
      punchedOut: !!attendance.punchOutTime, 
      lateStatus: attendance.lateStatus || null,
      halfDayStatus: attendance.halfDayStatus || null, 
      leaveStatus: attendance.leaveStatus || null,
      isLate: attendance.isLate || false
    });
    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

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

exports.checkLogoutStatus = async (req, res) => {
  try {
    const employeeId = req.user.id;
    const dateString = moment().format("YYYY-MM-DD"); 

    const attendance = await Attendance.findOne({ employee: employeeId, date: dateString });
    const isPunchedOut = attendance ? !!attendance.punchOutTime : false;

    const report = await Report.findOne({ user: employeeId, date: dateString });
    const isReportSubmitted = !!report;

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

    res.json({ canLogout: true });

  } catch (err) {
    console.error("Logout Validation Error:", err);
    res.status(500).json({ error: "Server error during logout check." });
  }
};