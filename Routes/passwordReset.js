const express = require("express");
const router = express.Router();
const User = require("../Model/User");

// Password generator (only uppercase and lowercase letters)
function generatePassword(length = 8) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

// Check if user can request password reset (once per day)
function canRequestPasswordReset(user) {
  if (!user.passwordResetRequest || !user.passwordResetRequest.lastRequested) {
    return true; // First time request
  }
  
  const lastRequest = new Date(user.passwordResetRequest.lastRequested);
  const now = new Date();
  const hoursSinceLastRequest = (now - lastRequest) / (1000 * 60 * 60);
  
  return hoursSinceLastRequest >= 24; // 24 hours = 1 day
}

// POST /api/password-reset/request
router.post("/request", async (req, res) => {
  try {
    const { email, phone } = req.body;

    // Find user by email or phone
    const user = await User.findOne({
      $or: [
        { email: email },
        { phone: phone }
      ]
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Check if user can request password reset
    if (!canRequestPasswordReset(user)) {
      return res.status(429).json({ 
        error: "You can use this option only once per day" 
      });
    }

    // Generate new password
    const newPassword = generatePassword(8);

    // Update user password and reset request tracking
    user.password = newPassword; // In production, you should hash this password
    user.passwordResetRequest = {
      lastRequested: new Date(),
      requestCount: (user.passwordResetRequest?.requestCount || 0) + 1
    };

    await user.save();

    // In production, send email/SMS with new password
    // For now, return the password (for testing purposes)
    res.json({ 
      message: "Password reset successful",
      newPassword: newPassword,
      warning: "This is a test environment. In production, the password would be sent via email/SMS."
    });

  } catch (error) {
    console.error("Password reset error:", error);
    res.status(500).json({ error: "Failed to reset password" });
  }
});

// GET /api/password-reset/check/:email or :phone
router.get("/check/:identifier", async (req, res) => {
  try {
    const { identifier } = req.params;

    const user = await User.findOne({
      $or: [
        { email: identifier },
        { phone: identifier }
      ]
    });

    if (!user) {
      return res.json({ canRequest: false, error: "User not found" });
    }

    const canRequest = canRequestPasswordReset(user);
    
    res.json({ 
      canRequest,
      lastRequested: user.passwordResetRequest?.lastRequested,
      requestCount: user.passwordResetRequest?.requestCount || 0
    });

  } catch (error) {
    console.error("Check password reset error:", error);
    res.status(500).json({ error: "Failed to check reset status" });
  }
});

module.exports = router;
