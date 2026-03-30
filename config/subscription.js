// Subscription Plans Configuration
const SUBSCRIPTION_PLANS = {
  free: {
    id: 'free',
    name: 'Free Plan',
    price: 0,
    applications: 1,
    description: 'Apply for 1 internship per month',
    features: ['1 internship application', 'Basic resume upload', 'Email notifications']
  },
  bronze: {
    id: 'bronze',
    name: 'Bronze Plan',
    price: 10000, // ₹100 in cents/paise
    applications: 3,
    description: 'Apply for 3 internships per month',
    features: ['3 internship applications', 'Priority resume review', 'Email support', 'Application tracking']
  },
  silver: {
    id: 'silver',
    name: 'Silver Plan',
    price: 30000, // ₹300 in cents/paise
    applications: 5,
    description: 'Apply for 5 internships per month',
    features: ['5 internship applications', 'Premium resume review', 'Priority email support', 'Advanced tracking', 'Interview tips']
  },
  gold: {
    id: 'gold',
    name: 'Gold Plan',
    price: 100000, // ₹1000 in cents/paise
    applications: -1, // Unlimited
    description: 'Unlimited internship applications',
    features: ['Unlimited applications', 'Expert resume review', '24/7 support', 'Advanced analytics', 'Personal career coaching', 'Guaranteed interviews']
  }
};

// Payment Window Configuration (IST Time)
const PAYMENT_WINDOW = {
  START_HOUR: 10, // 10:00 AM IST
  END_HOUR: 11,   // 11:00 AM IST
  TIMEZONE: 'Asia/Kolkata'
};

// Check if payment is allowed
const isPaymentWindowAllowed = () => {
  const now = new Date();
  const istTime = new Date(now.toLocaleString("en-US", { timeZone: PAYMENT_WINDOW.TIMEZONE }));
  const hours = istTime.getHours();
  
  return hours >= PAYMENT_WINDOW.START_HOUR && hours < PAYMENT_WINDOW.END_HOUR;
};

// Get time remaining until next payment window
const getTimeRemaining = () => {
  const now = new Date();
  const istTime = new Date(now.toLocaleString("en-US", { timeZone: PAYMENT_WINDOW.TIMEZONE }));
  const currentHour = istTime.getHours();
  
  if (currentHour >= PAYMENT_WINDOW.START_HOUR && currentHour < PAYMENT_WINDOW.END_HOUR) {
    return 'Payment window is open now!';
  }
  
  let nextWindow = new Date(istTime);
  if (currentHour >= PAYMENT_WINDOW.END_HOUR) {
    nextWindow.setDate(nextWindow.getDate() + 1);
  }
  
  nextWindow.setHours(PAYMENT_WINDOW.START_HOUR, 0, 0, 0);
  
  const diff = nextWindow.getTime() - istTime.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  return `Next payment window opens in ${hours}h ${minutes}m`;
};

// Get plan by ID
const getPlanById = (planId) => {
  return SUBSCRIPTION_PLANS[planId] || null;
};

// Get all plans
const getAllPlans = () => {
  return Object.values(SUBSCRIPTION_PLANS);
};

module.exports = {
  SUBSCRIPTION_PLANS,
  PAYMENT_WINDOW,
  isPaymentWindowAllowed,
  getTimeRemaining,
  getPlanById,
  getAllPlans
};
