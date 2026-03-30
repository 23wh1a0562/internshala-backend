const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const User = require('../Model/User');
const { isPaymentWindowAllowed, getPlanById } = require('../config/subscription');
const { sendSubscriptionInvoice, sendPaymentFailureNotification } = require('../services/emailService');

// Create payment intent
router.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount, currency, planId, email } = req.body;

    // Validate plan
    const plan = getPlanById(planId);
    if (!plan) {
      return res.status(400).json({ error: 'Invalid plan selected' });
    }

    // Check payment window (only for paid plans) - TEMPORARILY DISABLED FOR TESTING
    // if (plan.price > 0 && !isPaymentWindowAllowed()) {
    //   return res.status(403).json({ 
    //     error: 'Payments are only allowed between 10:00 AM and 11:00 AM IST',
    //     paymentWindow: false
    //   });
    // }

    // Validate amount matches plan
    if (amount !== plan.price) {
      return res.status(400).json({ error: 'Invalid payment amount' });
    }

    // Create a PaymentIntent with the order amount and currency
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: currency || 'inr',
      metadata: {
        planId: planId,
        email: email,
        planName: plan.name
      },
      automatic_payment_methods: {
        enabled: true,
      },
    });

    res.send({
      clientSecret: paymentIntent.client_secret,
      plan: plan,
      paymentWindow: true
    });
  } catch (error) {
    console.error('Stripe payment intent error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Webhook handler for payment confirmation
router.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.log(`Webhook signature verification failed.`, err.message);
    return res.sendStatus(400);
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      const { planId, email, planName } = paymentIntent.metadata;
      
      // Get plan details
      const plan = getPlanById(planId);
      if (!plan) {
        console.error('Invalid plan in payment metadata:', planId);
        break;
      }
      
      // Update user subscription
      User.findOneAndUpdate(
        { email: email },
        {
          $set: {
            subscription: {
              plan: planId,
              applications: plan.applications,
              applicationsUsed: 0,
              startDate: new Date().toISOString(),
              status: 'active',
              paymentId: paymentIntent.id
            }
          }
        },
        { new: true }
      ).then(async user => {
        if (user) {
          console.log(`Subscription activated for ${email}, Plan: ${planName}, Payment ID: ${paymentIntent.id}`);
          
          // Send invoice email
          try {
            await sendSubscriptionInvoice(email, plan, paymentIntent.id, paymentIntent.amount);
            console.log('Invoice email sent successfully');
          } catch (emailError) {
            console.error('Error sending invoice email:', emailError);
          }
        } else {
          console.error('User not found for email:', email);
        }
      }).catch(err => {
        console.error('Error updating user subscription:', err);
      });
      break;
      
    case 'payment_intent.payment_failed':
      const failedPayment = event.data.object;
      const { planId: failedPlanId, email: failedEmail, planName: failedPlanName } = failedPayment.metadata;
      
      console.log(`Payment failed for ${failedEmail}, Plan: ${failedPlanName}`);
      
      // Send failure notification
      (async () => {
        try {
          const failedPlan = getPlanById(failedPlanId);
          await sendPaymentFailureNotification(failedEmail, failedPlan, failedPayment.last_payment_error?.message || 'Payment failed');
          console.log('Payment failure email sent successfully');
        } catch (emailError) {
          console.error('Error sending payment failure email:', emailError);
        }
      })();
      break;
      
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  // Return a 200 response to acknowledge receipt of the event
  res.send();
});

// Helper function to get applications by plan
function getApplicationsByPlan(planId) {
  const plans = {
    free: 1,
    bronze: 3,
    silver: 5,
    gold: -1 // Unlimited
  };
  return plans[planId] || 1;
}

module.exports = router;
