const express = require("express");
const Assignment = require("../models/Assignment");

const router = express.Router();

// Get all assignments
router.get("/", async (req, res) => {
    try {
        const assignments = await Assignment.find().sort({ dueDate: 1 });
        res.json(assignments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;