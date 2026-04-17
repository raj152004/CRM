const express = require("express");
const router = express.Router();
const { getAllEmployees, employeesCount, deleteEmployees,getUpcomingBirthdays,raiseTicket,getMyTickets,getAllNotices} = require("../controllers/employeeController");
const { getEmployeePerformance } = require("../controllers/employeeController");
// const { protect } = require("../middleware/authMiddleware");
const authMiddleware = require("../middleware/auth");
const { isAdmin } = require("../middleware/authMiddleware");


router.get("/employees", authMiddleware, getAllEmployees);
router.get('/count', employeesCount);

router.get("/performance", getEmployeePerformance);

// router.delete("/:id", authMiddleware, isAdmin, deleteEmployees);
 router.delete("/:id",  deleteEmployees);

router.get("/birthdays/upcoming",authMiddleware , getUpcomingBirthdays);

// GET all employees from Sales department
router.get("/sales-employees", authMiddleware, async (req, res) => {
  try {
    const salesEmployees = await require("../models/Employee").find({
      role: "employee",
      department: "Sales",
    }).select("name email _id");

    res.json(salesEmployees);
  } catch (error) {
    console.error("Error fetching sales employees:", error);
    res.status(500).json({ error: "Failed to fetch sales employees" });
  }
});
router.post("/raise",  authMiddleware, raiseTicket);
router.get("/get/All-notice",authMiddleware,getAllNotices)


module.exports = router;
