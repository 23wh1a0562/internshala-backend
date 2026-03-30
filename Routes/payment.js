const express = require("express");
const router = express.Router();
const User = require("../Model/User");

// Check if payment is allowed (10:00 AM - 11:00 AM IST)
function isPaymentAllowed() {
  const now = new Date();
  const istTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const hours = istTime.getHours();
  const minutes = istTime.getMinutes();
  
  return hours === 10 && minutes >= 0 && minutes <= 59;
}

// POST /api/payment/subscribe
router.post("/subscribe", async (req, res) => {
  try {
    const { planId, email, paymentId } = req.body;

    // Payment window check disabled for testing
    // if (!isPaymentAllowed()) {
    //   return res.status(403).json({ 
    //     error: "Payments are only allowed between 10:00 AM and 11:00 AM IST" 
    //   });
    // }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Define plans
    const plans = {
      free: { applications: 1, price: 0 },
      bronze: { applications: 3, price: 100 },
      silver: { applications: 5, price: 300 },
      gold: { applications: -1, price: 1000 } // Unlimited
    };

    const plan = plans[planId];
    if (!plan) {
      return res.status(400).json({ error: "Invalid plan" });
    }

    // Update user subscription
    user.subscription = {
      plan: planId,
      applications: plan.applications,
      applicationsUsed: 0,
      startDate: new Date(),
      paymentId: paymentId,
      status: 'active'
    };

    await user.save();

    // TODO: Add email service integration for invoice delivery
    console.log(`Subscription activated for ${email}, Plan: ${planId}, Payment ID: ${paymentId}`);

    res.json({ 
      message: "Subscription successful",
      plan: planId,
      applications: plan.applications,
      paymentId: paymentId
    });

  } catch (error) {
    console.error("Subscribe error:", error);
    res.status(500).json({ error: "Failed to process subscription" });
  }
});

// GET /api/payment/plans
router.get("/plans", async (req, res) => {
  try {
    const plans = {
      free: { name: 'Free Plan', price: 0, applications: 1 },
      bronze: { name: 'Bronze Plan', price: 100, applications: 3 },
      silver: { name: 'Silver Plan', price: 300, applications: 5 },
      gold: { name: 'Gold Plan', price: 1000, applications: -1 }
    };

    res.json(plans);

  } catch (error) {
    console.error("Get plans error:", error);
    res.status(500).json({ error: "Failed to fetch plans" });
  }
});

// GET /api/payment/status/:email
router.get("/status/:email", async (req, res) => {
  try {
    const { email } = req.params;
    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({
      plan: user.subscription?.plan || 'free',
      applications: user.subscription?.applications || 1,
      applicationsUsed: user.subscription?.applicationsUsed || 0,
      startDate: user.subscription?.startDate,
      status: user.subscription?.status || 'inactive'
    });

  } catch (error) {
    console.error("Get payment status error:", error);
    res.status(500).json({ error: "Failed to fetch payment status" });
  }
});

// POST /api/payment/cancel
router.post("/cancel", async (req, res) => {
  try {
    const { email } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Cancel subscription
    user.subscription = null;
    user.applicationsUsed = 0;
    await user.save();

    res.json({ 
      message: "Subscription cancelled successfully",
      plan: 'free',
      applications: 1
    });

  } catch (error) {
    console.error("Cancel subscription error:", error);
    res.status(500).json({ error: "Failed to cancel subscription" });
  }
});

module.exports = router;
