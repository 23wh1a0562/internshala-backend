const mongoose = require("mongoose");
const User = require("./Model/User");

async function testIndex() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/internarea");
    console.log("Connected to MongoDB");

    // Check all users with password "123"
    const usersWithPassword123 = await User.find({ password: "123" });
    console.log("\n📋 ALL USERS WITH PASSWORD '123':");
    usersWithPassword123.forEach((user, index) => {
      console.log(`${index + 1}. Email: ${user.email}, Name: ${user.name}, ID: ${user._id}`);
    });

    // Check if there are any indexes on the User collection
    const indexes = await User.collection.indexes();
    console.log("\n📊 INDEXES ON USER COLLECTION:");
    indexes.forEach((index, i) => {
      console.log(`${i + 1}.`, JSON.stringify(index.key, null, 2));
    });

    // Test the exact query again
    console.log("\n🔍 TESTING EXACT QUERY:");
    const query = { email: "test@example.com" };
    console.log("Query:", JSON.stringify(query, null, 2));
    
    const user = await User.findOne(query);
    console.log("Result:", user ? user.email : "NOT FOUND");

    await mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error);
  }
}

testIndex();
