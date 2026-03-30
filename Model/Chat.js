const mongoose = require("mongoose");

const ChatSchema = new mongoose.Schema({
  participants: [String], // emails of both users
  messages: [{
    senderEmail: String,
    senderName: String,
    content: String,
    timestamp: {
      type: Date,
      default: Date.now,
    },
    type: {
      type: String,
      enum: ['text', 'post'],
      default: 'text'
    },
    postId: String, // for shared posts
    readBy: [{
      type: String, // email of user who read the message
      readAt: {
        type: Date,
        default: Date.now
      }
    }]
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Chat", ChatSchema);
