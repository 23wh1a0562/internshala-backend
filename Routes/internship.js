const express = require("express");
const router = express.Router();
const Internship = require("../Model/Internship");

// GET ALL INTERNSHIPS
router.get("/", async (req, res) => {
  try {
    const internships = await Internship.find();
    res.json(internships);
  } catch (error) {
    res.status(500).json(error);
  }
});

// GET SINGLE INTERNSHIP BY ID
router.get("/:id", async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    res.json(internship);
  } catch (error) {
    res.status(500).json(error);
  }
});
// Create new internship
router.post("/", async (req, res) => {
  try {
    const newInternship = new Internship(req.body);
    const savedInternship = await newInternship.save();
    res.status(201).json(savedInternship);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to create internship" });
  }
});
module.exports = router;