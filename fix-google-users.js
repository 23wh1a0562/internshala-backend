const mongoose = require("mongoose");
const User = require("./Model/User");

async function fixGoogleUsers() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/internarea");
    console.log("Connected to MongoDB");

    // Find all users without passwords
    const usersWithoutPassword = await User.find({ password: undefined });
    console.log(`\n📋 Found ${usersWithoutPassword.length} users without passwords:`);

    for (const user of usersWithoutPassword) {
      console.log(`- ${user.email} (${user.name})`);
      
      // Set default password
      user.password = "123";
      await user.save();
      
      console.log(`✅ Updated ${user.email} with password "123"`);
    }

    console.log("\n🎉 All Google users now have password '123'!");
    console.log("You can now login with email + password for any Google account!");

    await mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error);
  }
}

fixGoogleUsers();
