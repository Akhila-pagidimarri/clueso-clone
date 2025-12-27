const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Correct path to JSON file
const DATA_FILE = path.join(__dirname, "data", "feedback.json");

// Test route (optional but helpful)
app.get("/", (req, res) => {
  res.send("The dashboard UI is very clean and easy to use.");
});

// Get all feedback
app.get("/feedback", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  res.json(data);
});

// Save feedback (with debug log)
app.post("/feedback", (req, res) => {
  console.log("✅ Received feedback:", req.body); // IMPORTANT LOG

  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  data.push(req.body);

  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  res.json({ message: "Feedback saved successfully" });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
