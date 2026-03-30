const express = require("express");
const router = express.Router();
const User = require("../Model/User");
const bcrypt = require("bcryptjs");

// Helper function to generate JWT
const generateToken = (userId) => {
  return require('jsonwebtoken').sign(
    { userId },
    'your-secret-key-here', // In production, use environment variable
    { expiresIn: '7d' }
  );
};

// LOGIN ROUTE
router.post("/login", async (req, res) => {
  try {
    const { email, phone, password } = req.body;

    if (!password) {
      return res.status(400).json({ error: "Password is required" });
    }

    if (!email && !phone) {
      return res.status(400).json({ error: "Email or phone number is required" });
    }

    // Try direct query to avoid any issues
    let user = null;
    
    if (email) {
      user = await User.findOne({ email: email });
    } else if (phone) {
      user = await User.findOne({ phone: phone });
    }

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Check password (in production, use bcrypt.compare)
    if (user.password !== password) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Generate token
    const token = generateToken(user._id);

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        photo: user.photo
      }
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Login failed" });
  }
});

// REGISTER ROUTE
router.post("/register", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }

    if (!password) {
      return res.status(400).json({ error: "Password is required" });
    }

    if (!email && !phone) {
      return res.status(400).json({ error: "Email or phone number is required" });
    }

    // Check if user already exists (check email and phone separately)
    let existingUser = null;
    if (email) {
      existingUser = await User.findOne({ email });
    }
    if (phone && !existingUser) {
      existingUser = await User.findOne({ phone });
    }

    if (existingUser) {
      return res.status(400).json({ error: "User already exists with this email or phone number" });
    }

    // Create new user
    const newUser = new User({
      name,
      email: email || undefined,
      phone: phone || undefined,
      password, // In production, hash this with bcrypt
      friends: []
    });

    await newUser.save();

    // Generate token
    const token = generateToken(newUser._id);

    res.status(201).json({
      message: "Registration successful",
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        photo: newUser.photo
      }
    });

  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ error: "Registration failed" });
  }
});

module.exports = router;
