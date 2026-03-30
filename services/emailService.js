const nodemailer = require('nodemailer');

// Email transporter configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'internshalaclone@gmail.com',
    pass: process.env.EMAIL_PASS || 'your-app-password'
  }
});

// Send subscription invoice email
const sendSubscriptionInvoice = async (userEmail, plan, paymentId, amount) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'internshalaclone@gmail.com',
      to: userEmail,
      subject: `🎉 Subscription Confirmed - ${plan.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: white; margin: 0; font-size: 32px;">🎉 Payment Successful!</h1>
            <p style="color: white; margin: 10px 0 0 0; font-size: 18px;">Your subscription has been activated</p>
          </div>
          
          <div style="background: #f8f9fa; padding: 25px; border-radius: 10px; margin-bottom: 25px;">
            <h2 style="color: #333; margin-top: 0; border-bottom: 2px solid #667eea; padding-bottom: 10px;">Invoice Details</h2>
            
            <div style="margin: 20px 0;">
              <p style="margin: 8px 0; color: #666;"><strong>Invoice Number:</strong> INV-${Date.now()}</p>
              <p style="margin: 8px 0; color: #666;"><strong>Payment ID:</strong> ${paymentId}</p>
              <p style="margin: 8px 0; color: #666;"><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
              <p style="margin: 8px 0; color: #666;"><strong>Email:</strong> ${userEmail}</p>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #667eea;">
              <h3 style="color: #333; margin-top: 0;">${plan.name}</h3>
              <p style="color: #666; margin: 10px 0;">${plan.description}</p>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px;">
                <span style="font-size: 24px; font-weight: bold; color: #667eea;">₹${amount / 100}</span>
                <span style="background: #28a745; color: white; padding: 5px 15px; border-radius: 20px; font-size: 14px;">PAID</span>
              </div>
            </div>
          </div>
          
          <div style="background: #e8f5e8; padding: 20px; border-radius: 10px; margin-bottom: 25px;">
            <h3 style="color: #28a745; margin-top: 0;">What's Included:</h3>
            <ul style="color: #333; line-height: 1.8;">
              ${plan.features.map(feature => `<li style="margin: 5px 0;">✅ ${feature}</li>`).join('')}
            </ul>
          </div>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="https://your-frontend-url.com/dashboard" style="background: #667eea; color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; font-weight: bold; display: inline-block;">
              Go to Dashboard
            </a>
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
            <p style="color: #999; margin: 0; font-size: 14px;">
              Thank you for choosing Internshala Clone! 🚀
            </p>
            <p style="color: #999; margin: 5px 0 0 0; font-size: 12px;">
              This is an automated email. Please do not reply.
            </p>
          </div>
        </div>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Invoice email sent successfully:', result.messageId);
    return result;
  } catch (error) {
    console.error('Error sending invoice email:', error);
    throw error;
  }
};

// Send payment failure notification
const sendPaymentFailureNotification = async (userEmail, plan, error) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'internshalaclone@gmail.com',
      to: userEmail,
      subject: '❌ Payment Failed - Internshala Clone',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: #dc3545; padding: 30px; border-radius: 10px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: white; margin: 0; font-size: 32px;">❌ Payment Failed</h1>
            <p style="color: white; margin: 10px 0 0 0; font-size: 18px;">We couldn't process your subscription</p>
          </div>
          
          <div style="background: #f8f9fa; padding: 25px; border-radius: 10px;">
            <h2 style="color: #333; margin-top: 0;">Payment Details</h2>
            <p style="color: #666;"><strong>Plan:</strong> ${plan.name}</p>
            <p style="color: #666;"><strong>Amount:</strong> ₹${plan.price / 100}</p>
            <p style="color: #666;"><strong>Error:</strong> ${error}</p>
          </div>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="https://your-frontend-url.com/subscription" style="background: #667eea; color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; font-weight: bold;">
              Try Again
            </a>
          </div>
        </div>
      `
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Payment failure email sent:', result.messageId);
    return result;
  } catch (error) {
    console.error('Error sending payment failure email:', error);
    throw error;
  }
};

module.exports = {
  sendSubscriptionInvoice,
  sendPaymentFailureNotification
};
