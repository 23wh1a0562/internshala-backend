const mongoose = require("mongoose");
const User = require("./Model/User");

async function fixUser() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/internarea");
    console.log("Connected to MongoDB");

    // Find your actual user
    const user = await User.findOne({ email: "23wh1a0562@bvrithyderabad.edu.in" });
    
    if (user) {
      console.log("✅ Found your user!");
      console.log("Current email:", user.email);
      console.log("Current name:", user.name);
      
      // Update with simple password
      user.password = "123";
      await user.save();
      
      console.log("✅ Password updated to: 123");
      console.log("🎯 Now you can login with:");
      console.log("   Email: 23wh1a0562@bvrithyderabad.edu.in");
      console.log("   Password: 123");
    } else {
      console.log("❌ User not found");
    }

    await mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error);
  }
}

fixUser();
