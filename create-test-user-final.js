const mongoose = require("mongoose");
const User = require("./Model/User");

async function createTestUser() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/internarea");
    console.log("Connected to MongoDB");

    // Check if test user exists
    const existingUser = await User.findOne({ email: "test@example.com" });
    
    if (existingUser) {
      console.log("✅ Test user already exists, updating password...");
      existingUser.password = "123";
      await existingUser.save();
      console.log("✅ Test user password updated to: 123");
    } else {
      console.log("❌ Test user doesn't exist, creating...");
      const newUser = new User({
        name: "Test User",
        email: "test@example.com",
        phone: "+1234567890",
        password: "123",
        friends: []
      });
      
      await newUser.save();
      console.log("✅ Test user created with password: 123");
    }

    console.log("\n🎯 LOGIN CREDENTIALS READY:");
    console.log("1. YOUR GOOGLE USER:");
    console.log("   Email: 23wh1a0562@bvrithyderabad.edu.in");
    console.log("   Password: 123");
    console.log("\n2. TEST USER:");
    console.log("   Email: test@example.com");
    console.log("   Password: 123");

    await mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error);
  }
}

createTestUser();
