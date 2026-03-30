const mongoose = require("mongoose");

const FriendSchema = new mongoose.Schema({
  userEmail: String,
  friends: [String]
});

module.exports = mongoose.model("Friend", FriendSchema);