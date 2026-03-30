const express = require("express");
const router = express.Router();
const Application = require("../Model/Application");


// CREATE APPLICATION
router.post("/", async (req, res) => {
  try {
    const applicationData = new Application({
      company: req.body.company,
      category: req.body.category,
      coverLetter: req.body.coverLetter,
      user: req.body.user,
      Application: req.body.Application,
      availability: req.body.availability
    });

    const savedApplication = await applicationData.save();

    res.status(200).json(savedApplication);

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to submit application" });
  }
});


// GET ALL APPLICATIONS
router.get("/", async (req, res) => {
  try {
    const data = await Application.find();
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error" });
  }
});


// GET APPLICATION BY ID
router.get("/:id", async (req, res) => {
  try {
    const data = await Application.findById(req.params.id);

    if (!data) {
      return res.status(404).json({ error: "Application not found" });
    }

    res.status(200).json(data);

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error" });
  }
});


// UPDATE APPLICATION STATUS
router.put("/:id", async (req, res) => {
  const { action } = req.body;
  let status;

  if (action === "accepted") status = "accepted";
  else if (action === "rejected") status = "rejected";
  else return res.status(400).json({ error: "Invalid action" });

  try {
    const updatedApplication = await Application.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      { new: true }
    );

    if (!updatedApplication) {
      return res.status(404).json({ error: "Application not found" });
    }

    res.status(200).json(updatedApplication);

  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;