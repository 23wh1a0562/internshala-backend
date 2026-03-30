const mongoose = require("mongoose");
const User = require("./Model/User");

async function debugUsers() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/internarea");
    console.log("Connected to MongoDB");

    // Find all users
    const allUsers = await User.find({});
    console.log("\n📋 ALL USERS IN DATABASE:");
    allUsers.forEach((user, index) => {
      console.log(`${index + 1}. Email: ${user.email}, Name: ${user.name}, Password: ${user.password}`);
    });

    // Find test user specifically
    const testUser = await User.findOne({ email: "test@example.com" });
    console.log("\n🔍 TEST USER SEARCH:");
    console.log("Looking for: test@example.com");
    console.log("Found:", testUser ? "YES" : "NO");
    if (testUser) {
      console.log(`Email: ${testUser.email}, Name: ${testUser.name}`);
    } else {
      console.log("❌ Test user not found!");
    }

    // Find your user
    const bhavyaUser = await User.findOne({ email: "23wh1a0562@bvrithyderabad.edu.in" });
    console.log("\n🔍 BHAVYA USER SEARCH:");
    console.log("Looking for: 23wh1a0562@bvrithyderabad.edu.in");
    console.log("Found:", bhavyaUser ? "YES" : "NO");
    if (bhavyaUser) {
      console.log(`Email: ${bhavyaUser.email}, Name: ${bhavyaUser.name}`);
    }

    await mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error);
  }
}

debugUsers();
