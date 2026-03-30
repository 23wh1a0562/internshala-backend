const mongoose = require("mongoose");
const User = require("./Model/User");

async function debugQuery() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/internarea");
    console.log("Connected to MongoDB");

    const email = "test@example.com";
    const phone = undefined;

    console.log("\n🔍 TESTING EXACT SAME QUERY AS AUTH ROUTE:");
    console.log("Email:", email);
    console.log("Phone:", phone);

    // Test the exact same query
    const user = await User.findOne({
      $or: [
        { email: email },
        { phone: phone }
      ]
    });

    console.log("\n📊 QUERY RESULTS:");
    console.log("Found user:", user ? "YES" : "NO");
    if (user) {
      console.log("User ID:", user._id);
      console.log("User email:", user.email);
      console.log("User name:", user.name);
    }

    // Test individual queries
    console.log("\n🔍 TESTING INDIVIDUAL QUERIES:");
    
    const emailQuery = await User.findOne({ email: email });
    console.log("Email query result:", emailQuery ? emailQuery.email : "NOT FOUND");
    
    const phoneQuery = await User.findOne({ phone: phone });
    console.log("Phone query result:", phoneQuery ? phoneQuery.phone : "NOT FOUND");

    // Test if there are any issues with the $or query
    console.log("\n🔍 TESTING $OR QUERY COMPONENTS:");
    
    const emailComponent = await User.findOne({ email: email });
    console.log("Email component:", emailComponent ? emailComponent.email : "NOT FOUND");
    
    const phoneComponent = await User.findOne({ phone: phone });
    console.log("Phone component:", phoneComponent ? phoneComponent.phone : "NOT FOUND");

    await mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error);
  }
}

debugQuery();
