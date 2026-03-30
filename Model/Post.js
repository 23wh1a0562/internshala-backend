const mongoose = require("mongoose");

const CommentSchema = new mongoose.Schema({
  userId: String,
  userName: String,
  text: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const PostSchema = new mongoose.Schema({
  userId: String,
  userName: String,
  userPhoto: String,
  userEmail: String,
  caption: String,
  mediaUrl: String,
  mediaType: String, // "image" or "video"
  likes: [String],   // store user ids or emails
  comments: [CommentSchema],
  shares: {
    type: Number,
    default: 0,
  },
  sharedWith: [String], // store emails of friends this post was shared with
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Post", PostSchema);