const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
    course: {
        type: String,
        required: true
    },
    attendedClasses: {
        type: Number,
        required: true
    },
    totalClasses: {
        type: Number,
        required: true
    }
});

module.exports = mongoose.model("Attendance", attendanceSchema);