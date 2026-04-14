const Project = require("../models/Project");

// ✅ Sabhi Projects ko fetch karne ke liye
exports.getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({ msg: "Projects fetch karne mein galti hui", error: err.message });
  }
};

// ✅ Naya Project create karne ke liye
exports.createProject = async (req, res) => {
  try {
    const { name, title, details } = req.body;

    // Check agar project name pehle se hai
    const existingProject = await Project.findOne({ name });
    if (existingProject) {
      return res.status(400).json({ msg: "Is naam ka project pehle se bana hua hai" });
    }

    const newProject = new Project({
      name,
      title,
      details,
    });

    await newProject.save();

    res.status(201).json({
      msg: "Project successfully created",
      project: newProject,
    });
  } catch (err) {
    res.status(500).json({ msg: "Project save karne mein galti hui", error: err.message });
  }
};

exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("assignedTo", "name email")
      .populate("project", "name title");  // 🔥 project details

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Error getting tasks", error: err.message });
  }
};

exports.getProjectWiseEmployees = async (req, res) => {
  try {
    const data = await Task.aggregate([
      {
        $lookup: {
          from: "employees",
          localField: "assignedTo",
          foreignField: "_id",
          as: "employee",
        },
      },
      {
        $lookup: {
          from: "projects",
          localField: "project",
          foreignField: "_id",
          as: "project",
        },
      },
      { $unwind: "$employee" },
      { $unwind: "$project" },

      {
        $group: {
          _id: "$project.name",
          employees: {
            $addToSet: "$employee.name",
          },
        },
      },
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
};