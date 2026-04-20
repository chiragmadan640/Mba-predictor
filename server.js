const express = require("express");
const cors = require("cors");

console.log("NEW SERVER FILE RUNNING");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ ROOT ROUTE (THIS IS THE FIX)
app.get("/", (req, res) => {
    res.send("Server is working 🚀");
});

// ✅ TEST ROUTE
app.get("/test", (req, res) => {
    res.send("Test route working");
});

// ✅ POST API
app.post("/save-lead", (req, res) => {
    console.log("Data received:", req.body);
    res.json({ message: "Success" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
const PORT = process.env.PORT || 5000;