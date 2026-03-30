const express = require("express");
const router = express.Router();
const User = require("../Model/User");

// save user if not already موجود
router.post("/save", async (req, res) => {
  try {
    const { name, email, photo } = req.body;

    let existingUser = await User.findOne({ email });

    if (!existingUser) {
      existingUser = new User({
        name,
        email,
        photo,
        friends: [],
      });

      await existingUser.save();
    } else {
      // Update existing user with latest Google profile info
      existingUser.name = name;
      existingUser.photo = photo;
      await existingUser.save();
    }

    res.status(200).json(existingUser);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to save user" });
  }
});

// get all users
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});
// ADD FRIEND
router.post("/add-friend", async (req, res) => {
  try {

    const { userEmail, friendEmail } = req.body;

    if (!userEmail || !friendEmail) {
      return res.status(400).json({
        error: "Emails are required"
      });
    }

    if (userEmail === friendEmail) {
      return res.status(400).json({
        error: "You cannot add yourself"
      });
    }

    const user = await User.findOne({ email: userEmail });
    const friend = await User.findOne({ email: friendEmail });

    if (!user || !friend) {
      return res.status(404).json({
        error: "User not found"
      });
    }

    // already friends
    if (user.friends.includes(friendEmail)) {
      return res.status(400).json({
        error: "Already friends"
      });
    }

    // add both sides
    user.friends.push(friendEmail);
    friend.friends.push(userEmail);

    await user.save();
    await friend.save();

    res.json({
      message: "Friend added successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Failed to add friend"
    });

  }
});

module.exports = router;