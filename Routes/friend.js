const express = require("express");

const router = express.Router();

const User = require("../Model/User");





// ADD FRIEND

router.post("/add", async (req, res) => {



  try {



    const { userEmail, friendEmail } = req.body;



    const user = await User.findOne({ email: userEmail });

    const friend = await User.findOne({ email: friendEmail });



    if (!user || !friend) {

      return res.status(404).json({ error: "User not found" });

    }



    // create friends array if missing

    if (!user.friends) user.friends = [];

    if (!friend.friends) friend.friends = [];



    // prevent duplicate friend

    if (user.friends.includes(friendEmail)) {

      return res.json({ message: "Already friends" });

    }



    // add friend both sides

    user.friends.push(friendEmail);

    friend.friends.push(userEmail);



    await user.save();

    await friend.save();



    res.json({ message: "Friend added successfully" });



  } catch (error) {



    console.log(error);

    res.status(500).json({ error: "Failed to add friend" });



  }



});





// REMOVE FRIEND

router.post("/remove", async (req, res) => {

  try {

    const { userEmail, friendEmail } = req.body;

    const user = await User.findOne({ email: userEmail });

    const friend = await User.findOne({ email: friendEmail });

    if (!user || !friend) {

      return res.status(404).json({ error: "User not found" });

    }

    // Remove friend from both sides

    user.friends = user.friends.filter(email => email !== friendEmail);

    friend.friends = friend.friends.filter(email => email !== userEmail);

    await user.save();

    await friend.save();

    res.json({ message: "Friend removed successfully" });

  } catch (error) {

    console.log(error);

    res.status(500).json({ error: "Failed to remove friend" });

  }

});





module.exports = router;