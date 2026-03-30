const mongoose = require("mongoose");
const User = require("./Model/User");

async function testUser() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/internarea");
    console.log("Connected to MongoDB");

    // Check if test user exists
    const existingUser = await User.findOne({ email: "test@example.com" });
    
    if (existingUser) {
      console.log("✅ User exists!");
      console.log("Email:", existingUser.email);
      console.log("Password exists:", !!existingUser.password);
      console.log("Actual password:", existingUser.password);
      console.log("Phone:", existingUser.phone);
      console.log("Name:", existingUser.name);
      
      if (!existingUser.password) {
        console.log("❌ Password is missing! Adding password...");
        existingUser.password = "password123";
        existingUser.phone = "+1234567890";
        await existingUser.save();
        console.log("✅ Password added successfully!");
      }
    } else {
      console.log("❌ User doesn't exist! Creating new user...");
      
      const newUser = new User({
        name: "Test User",
        email: "test@example.com",
        phone: "+1234567890",
        password: "password123",
        friends: []
      });
      
      await newUser.save();
      console.log("✅ New user created successfully!");
    }

    await mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error);
  }
}

testUser();
