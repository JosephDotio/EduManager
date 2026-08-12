const mongoose = require("mongoose");
require("dotenv").config();

const Course = require("./models/Course");
const Assignment = require("./models/Assignment");
const Attendance = require("./models/Attendance");
const Grade = require("./models/Grade");
const Announcement = require("./models/Announcement");

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected for seeding...");

        // Clear old data
        await Course.deleteMany();
        await Assignment.deleteMany();
        await Attendance.deleteMany();
        await Grade.deleteMany();
        await Announcement.deleteMany();

        // Courses
        await Course.insertMany([
            {
                name: "Data Structures",
                code: "CS301",
                instructor: "Dr. Sharma",
                credits: 4,
                progress: 75
            },
            {
                name: "Operating Systems",
                code: "CS302",
                instructor: "Prof. Das",
                credits: 4,
                progress: 68
            },
            {
                name: "Database Management",
                code: "CS303",
                instructor: "Dr. Sen",
                credits: 3,
                progress: 82
            },
            {
                name: "Computer Networks",
                code: "CS304",
                instructor: "Prof. Roy",
                credits: 3,
                progress: 70
            },
            {
                name: "Software Engineering",
                code: "CS305",
                instructor: "Dr. Khan",
                credits: 3,
                progress: 65
            }
        ]);

        // Assignments
        await Assignment.insertMany([
            {
                title: "Binary Search Implementation",
                course: "Data Structures",
                description: "Implement binary search using C.",
                dueDate: new Date("2026-08-15"),
                status: "Pending"
            },
            {
                title: "Process Scheduling",
                course: "Operating Systems",
                description: "Study and implement CPU scheduling algorithms.",
                dueDate: new Date("2026-08-18"),
                status: "Pending"
            },
            {
                title: "Database Normalization",
                course: "Database Management",
                description: "Prepare normalization examples up to 3NF.",
                dueDate: new Date("2026-08-20"),
                status: "Completed"
            },
            {
                title: "Network Protocol Report",
                course: "Computer Networks",
                description: "Prepare a report on TCP/IP protocols.",
                dueDate: new Date("2026-08-22"),
                status: "Pending"
            }
        ]);

        // Attendance
        await Attendance.insertMany([
            {
                course: "Data Structures",
                attendedClasses: 43,
                totalClasses: 50
            },
            {
                course: "Operating Systems",
                attendedClasses: 38,
                totalClasses: 45
            },
            {
                course: "Database Management",
                attendedClasses: 40,
                totalClasses: 44
            },
            {
                course: "Computer Networks",
                attendedClasses: 35,
                totalClasses: 42
            },
            {
                course: "Software Engineering",
                attendedClasses: 32,
                totalClasses: 40
            }
        ]);

        // Grades
        await Grade.insertMany([
            {
                course: "Data Structures",
                marks: 88,
                grade: "A"
            },
            {
                course: "Operating Systems",
                marks: 82,
                grade: "A"
            },
            {
                course: "Database Management",
                marks: 91,
                grade: "A+"
            },
            {
                course: "Computer Networks",
                marks: 79,
                grade: "B+"
            },
            {
                course: "Software Engineering",
                marks: 85,
                grade: "A"
            }
        ]);

        // Announcements
        await Announcement.insertMany([
            {
                title: "Mid-Semester Examination",
                description: "Mid-semester examination schedule has been published."
            },
            {
                title: "Project Submission",
                description: "Submit your semester project before the deadline."
            },
            {
                title: "Industrial Training",
                description: "IBM industrial training sessions are currently in progress."
            }
        ]);

        console.log("Database seeded successfully ✅");

        process.exit();
    } catch (error) {
        console.error("Seeding failed ❌");
        console.error(error.message);
        process.exit(1);
    }
};

seedDatabase();