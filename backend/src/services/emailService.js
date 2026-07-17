const resend = require('../config/resend');

const sendOTPEmail = async (email, otp, name) => {
  try {
    await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Verify Your Email - OTP Code',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
          <h2>Hi ${name},</h2>
          <p>Your OTP for email verification is:</p>
          <h1 style="letter-spacing: 5px; color: #333;">${otp}</h1>
          <p>This OTP is valid for <strong>10 minutes</strong>.</p>
          <p>If you didn't request this, please ignore this email.</p>
        </div>
      `,
    });
  } catch (err) {
    console.error('Email send error:', err.message);
    throw new Error('Failed to send OTP email');
  }
};

module.exports = { sendOTPEmail };