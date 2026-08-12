const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    code: {
        type: String,
        required: true
    },
    instructor: {
        type: String,
        required: true
    },
    credits: {
        type: Number,
        required: true
    },
    progress: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model("Course", courseSchema);