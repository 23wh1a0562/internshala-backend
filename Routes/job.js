const express = require("express");
const router = express.Router();
const Job = require("../Model/Job");

// Get all jobs
router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (error) {
    res.status(500).json(error);
  }
});

// Get job by ID
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  if (!id || id === "undefined") {
    return res.status(400).json({ error: "Invalid ID" });
  }

  try {
    const data = await Job.findById(id); // ✅ FIXED HERE

    if (!data) {
      return res.status(404).json({ error: "Job not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error" });
  }
});
// Create new job
router.post("/", async (req, res) => {
  try {
    const newJob = new Job(req.body);
    const savedJob = await newJob.save();
    res.status(201).json(savedJob);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to create job" });
  }
});
module.exports = router;