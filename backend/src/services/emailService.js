const brevo = require('../config/brevo');

const sendOTPEmail = async (email, otp, name) => {
  try {
    await brevo.transactionalEmails.sendTransacEmail({
      sender: {
        email: process.env.EMAIL_FROM,
        name: process.env.EMAIL_FROM_NAME || 'App',
      },
      replyTo: {
        email: process.env.EMAIL_FROM,
        name: process.env.EMAIL_FROM_NAME || 'Support',
      },
      to: [{ email, name }],
      subject: 'Verify Your Email - OTP Code',
      tags: ['OTP_Verification'],
      headers: {
        'importance': 'high',
        'X-Priority': '1'
      },
      htmlContent: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
          <h2 style="color: #333;">Hi ${name},</h2>
          <p style="color: #555; font-size: 16px;">Your OTP for email verification is:</p>
          <div style="text-align: center; margin: 20px 0;">
            <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #2c3e50; padding: 10px 20px; background: #f4f4f4; border-radius: 5px;">${otp}</span>
          </div>
          <p style="color: #555; font-size: 14px;">This OTP is valid for <strong>10 minutes</strong>.</p>
          <p style="color: #999; font-size: 12px; margin-top: 20px;">If you didn't request this, please ignore this email or contact support.</p>
        </div>
      `,
    });
  } catch (err) {
    console.error('Email send error:', err.response?.body || err.message || err);
    throw new Error('Failed to send OTP email');
  }
};

module.exports = { sendOTPEmail };