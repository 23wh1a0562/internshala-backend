const mongoose = require("mongoose");
const User = require("./Model/User");

async function forceUpdate() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/internarea");
    console.log("Connected to MongoDB");

    // Delete any existing test user and create fresh one
    await User.deleteMany({ email: "test@example.com" });
    console.log("🗑️ Deleted existing test user");

    // Create fresh test user
    const testUser = new User({
      name: "Test User",
      email: "test@example.com",
      phone: "+1234567890",
      password: "123",
      friends: []
    });
    
    await testUser.save();
    console.log("✅ Created fresh test user with password: 123");

    // Also update your main user
    const mainUser = await User.findOne({ email: "23wh1a0562@bvrithyderabad.edu.in" });
    if (mainUser) {
      mainUser.password = "123";
      await mainUser.save();
      console.log("✅ Updated main user password to: 123");
    }

    console.log("\n🎯 READY TO LOGIN:");
    console.log("1. TEST USER:");
    console.log("   Email: test@example.com");
    console.log("   Password: 123");
    console.log("\n2. YOUR USER:");
    console.log("   Email: 23wh1a0562@bvrithyderabad.edu.in");
    console.log("   Password: 123");

    await mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error);
  }
}

forceUpdate();
