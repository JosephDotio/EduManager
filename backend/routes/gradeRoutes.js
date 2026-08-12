const express = require("express");
const Grade = require("../models/Grade");

const router = express.Router();

// Get all grades
router.get("/", async (req, res) => {
  try {
    const grades = await Grade.find();
    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
