const express = require("express");
const router = express.Router();
const admin = require("./admin");
const intern = require("./internship");
const job = require("./job");
const application=require("./application")

router.use("/admin", admin);
router.use("/internship", intern);
router.use("/job", job);
router.use("/application", application);

router.get("/users", async (req,res)=>{

  const users = await User.find();
  res.json(users);

});
module.exports = router;
