const mongoose = require("mongoose");

const gradeSchema = new mongoose.Schema({
    course: {
        type: String,
        required: true
    },
    marks: {
        type: Number,
        required: true
    },
    grade: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("Grade", gradeSchema);