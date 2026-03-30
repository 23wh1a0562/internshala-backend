const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema({
  company: String,
  category: String,
  coverLetter: String,
  availability: String,
  user: Object,
  Application: Object,
  status: {
    type: String,
    enum: ["accepted", "pending", "rejected"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Application", ApplicationSchema);