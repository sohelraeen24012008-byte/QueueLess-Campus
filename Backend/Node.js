const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Queue data
let queue = [];
let tokenNumber = 0;
let currentToken = null;

// Home
app.get("/", (req, res) => {
    res.send("QueueLess Campus Backend is Running!");
});

// Generate Token
app.post("/api/token", (req, res) => {
    tokenNumber++;

    const token = `A-${String(tokenNumber).padStart(3, "0")}`;

    queue.push({
        token: token,
        status: "Waiting"
    });

    res.json({
        success: true,
        message: "Token generated successfully",
        token: token
    });
});

// Get Queue
app.get("/api/queue", (req, res) => {
    res.json({
        currentToken: currentToken,
        queue: queue
    });
});

// Call Next Token
app.post("/api/next", (req, res) => {

    if (queue.length === 0) {
        return res.json({
            success: false,
            message: "No students in queue"
        });
    }

    const nextStudent = queue.shift();

    currentToken = nextStudent.token;
    nextStudent.status = "Serving";

    res.json({
        success: true,
        message: "Next token called",
        currentToken: currentToken
    });
});

// Reset Queue
app.post("/api/reset", (req, res) => {
    queue = [];
    tokenNumber = 0;
    currentToken = null;

    res.json({
        success: true,
        message: "Queue reset successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`QueueLess Campus server running at http://localhost:${PORT}`);
});