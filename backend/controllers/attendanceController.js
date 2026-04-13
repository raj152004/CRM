const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");
const moment = require("moment");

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
