const express = require("express");
const app = express();

// Simple test endpoint
app.get("/test", (req, res) => {
  console.log("🔍 TEST ENDPOINT HIT!");
  res.json({ message: "Backend is working!" });
});

app.listen(5001, () => {
  console.log("Test server running on port 5001");
  console.log("Visit: http://localhost:5001/test");
});
