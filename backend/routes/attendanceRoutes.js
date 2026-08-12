const express = require("express");
const Attendance = require("../models/Attendance");

const router = express.Router();

// Get attendance
router.get("/", async (req, res) => {
  try {
    const attendance = await Attendance.find();

    const result = attendance.map((item) => ({
      ...item.toObject(),
      percentage: Math.round((item.attendedClasses / item.totalClasses) * 100),
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
