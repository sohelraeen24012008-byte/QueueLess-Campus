const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Queue data
let students = [];
let tokenNumber = 0;
let currentToken = null;

// Home route
app.get("/", (req, res) => {
    res.send("QueueLess Campus Backend is Running!");
});

// Generate Token
app.post("/api/token", (req, res) => {
    tokenNumber++;

    const token = "A-" + String(tokenNumber).padStart(3, "0");

    const student = {
        token: token,
        status: "Waiting"
    };

    students.push(student);

    res.json({
        success: true,
        message: "Token Generated Successfully!",
        student: student
    });
});

// Get All Queue Details
app.get("/api/queue", (req, res) => {
    res.json({
        currentToken: currentToken,
        totalWaiting: students.length,
        students: students
    });
});

// Call Next Token (Admin)
app.post("/api/next", (req, res) => {
    if (students.length === 0) {
        return res.status(400).json({
            success: false,
            message: "No students are waiting!"
        });
    }

    const nextStudent = students.shift();

    nextStudent.status = "Serving";
    currentToken = nextStudent.token;

    res.json({
        success: true,
        message: "Next Token Called!",
        currentToken: currentToken,
        student: nextStudent
    });
});

// Reset Queue (Admin)
app.post("/api/reset", (req, res) => {
    students = [];
    tokenNumber = 0;
    currentToken = null;

    res.json({
        success: true,
        message: "Queue Reset Successfully!"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(
        `QueueLess Campus server running at http://localhost:${PORT}`
    );
});