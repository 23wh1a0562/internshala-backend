const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  photo: String,
  phone: String,
  password: String,
  friends: [
    {
      type: String
    }
  ],
  passwordResetRequest: {
    lastRequested: Date,
    requestCount: {
      type: Number,
      default: 0
    }
  },
  subscription: {
    plan: {
      type: String,
      default: 'free'
    },
    applications: {
      type: Number,
      default: 1
    },
    applicationsUsed: {
      type: Number,
      default: 0
    },
    startDate: Date,
    status: {
      type: String,
      default: 'inactive'
    },
    paymentId: String
  }
});

module.exports = mongoose.model("User", UserSchema);