const mongoose = require("mongoose");
const User = require("./Model/User");

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/internarea")
  .then(() => {
    console.log("MongoDB Connected");
    
    // Create test user
    const testUser = new User({
      name: "Test User",
      email: "test@example.com",
      phone: "+1234567890",
      password: "password123",
      friends: []
    });

    // Check if user already exists
    User.findOne({ email: "test@example.com" })
      .then(existingUser => {
        if (existingUser) {
          console.log("Test user already exists!");
          console.log("Email: test@example.com");
          console.log("Password: password123");
        } else {
          // Save new user
          testUser.save()
            .then(() => {
              console.log("Test user created successfully!");
              console.log("Email: test@example.com");
              console.log("Password: password123");
              console.log("Phone: +1234567890");
            })
            .catch(err => console.error("Error creating user:", err));
        }
        mongoose.connection.close();
      })
      .catch(err => console.error("Error finding user:", err));
  })
  .catch(err => console.error("MongoDB connection error:", err));
