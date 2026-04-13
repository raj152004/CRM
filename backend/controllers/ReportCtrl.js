// ✅ 1. TODAY ALL REPORTS (Dashboard)
const Report = require("../models/reportModel");
const moment = require("moment");
const Attendance = require("../models/Attendance");
const Employee= require("../models/Employee");
exports.getTodayReports = async (req, res) => {
  try {
    const today = moment().format("YYYY-MM-DD");

    const reports = await Report.find({ date: today })
      .populate("user", "name email department")
      .sort({ createdAt: -1 });

    const formatted = reports.map(r => ({
      _id: r._id,
      employeeId: r.user,
      workReport: r.content,
      createdAt: r.createdAt
    }));

    res.json(formatted);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ✅ 2. SINGLE USER ALL REPORTS (CLICK USER)
exports.getUserReports = async (req, res) => {
  try {
    const { userId } = req.params;

    const reports = await Report.find({ user: userId })
      .populate("user", "name email department")
      .sort({ createdAt: -1 });

    const formatted = reports.map(r => ({
      _id: r._id,
      employeeId: r.user,
      workReport: r.content,
      createdAt: r.createdAt
    }));

    res.json(formatted);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ✅ 3. SEARCH BY NAME
exports.searchReports = async (req, res) => {
  try {
    const { name } = req.query;

    const users = await Employee.find({
      name: { $regex: name, $options: "i" }
    });

    const userIds = users.map(u => u._id);

    const reports = await Report.find({ user: { $in: userIds } })
      .populate("user", "name email department")
      .sort({ createdAt: -1 });

    const formatted = reports.map(r => ({
      _id: r._id,
      employeeId: r.user,
      workReport: r.content,
      createdAt: r.createdAt
    }));

    res.json(formatted);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ✅ 4. WEEKLY REPORTS
exports.getWeeklyReports = async (req, res) => {
  try {
    const end = moment();
    const start = moment().subtract(7, "days");

    const reports = await Report.find({
      date: {
        $gte: start.format("YYYY-MM-DD"),
        $lte: end.format("YYYY-MM-DD")
      }
    })
      .populate("user", "name email department")
      .sort({ createdAt: -1 });

    const formatted = reports.map(r => ({
      _id: r._id,
      employeeId: r.user,
      workReport: r.content,
      createdAt: r.createdAt
    }));

    res.json(formatted);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ✅ 5. MONTHLY REPORTS
exports.getMonthlyReports = async (req, res) => {
  try {
    const month = moment().format("YYYY-MM");

    const reports = await Report.find({
      date: { $regex: `^${month}` }
    })
      .populate("user", "name email department")
      .sort({ createdAt: -1 });

    const formatted = reports.map(r => ({
      _id: r._id,
      employeeId: r.user,
      workReport: r.content,
      createdAt: r.createdAt
    }));

    res.json(formatted);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ✅ 6. COMBINED FILTER (🔥 MOST IMPORTANT)
exports.getFilteredReports = async (req, res) => {
  try {
    const { name, type } = req.query;

    let userFilter = {};
    let dateFilter = {};

    // 🔍 Name filter
    if (name) {
      const users = await Employee.find({
        name: { $regex: name, $options: "i" }
      });
      userFilter.user = { $in: users.map(u => u._id) };
    }

    // 📅 Date filter
    if (type === "weekly") {
      const start = moment().subtract(7, "days").format("YYYY-MM-DD");
      const end = moment().format("YYYY-MM-DD");

      dateFilter.date = { $gte: start, $lte: end };

    } else if (type === "monthly") {
      const month = moment().format("YYYY-MM");
      dateFilter.date = { $regex: `^${month}` };
    }

    const reports = await Report.find({
      ...userFilter,
      ...dateFilter
    })
      .populate("user", "name email department")
      .sort({ createdAt: -1 });

    const formatted = reports.map(r => ({
      _id: r._id,
      employeeId: r.user,
      workReport: r.content,
      createdAt: r.createdAt
    }));

    res.json(formatted);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};