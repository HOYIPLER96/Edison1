// Smart Collection System - Debt Collection Platform
// Deployed on Vercel with Resend API integration

import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { Resend } from 'resend';

// Initialize Resend with API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY || 're_TxipqT6u_GvsVzag29EnBK7jpR6SUFYAt');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-domain.vercel.app', 'https://debt-collection-system.vercel.app']
    : ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
app.use(bodyParser.json());
app.use(express.static('.'));

// In-memory storage for verification codes (use database in production)
const verificationCodes = {};

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'Smart Collection System',
    timestamp: new Date().toISOString()
  });
});

// Registration endpoint - Send verification code
app.post('/api/register', async (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    return res.status(400).json({ 
      success: false,
      message: 'Email and password are required.' 
    });
  }

  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      success: false,
      message: 'Invalid email format.' 
    });
  }

  // Password strength validation
  if (password.length < 6) {
    return res.status(400).json({ 
      success: false,
      message: 'Password must be at least 6 characters long.' 
    });
  }

  // Generate 6-digit verification code
  const code = Math.floor(100000 + Math.random() * 900000);
  verificationCodes[email] = { 
    code, 
    expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
    attempts: 0
  };

  try {
    // Send verification email
    const emailData = await resend.emails.send({
      from: 'Smart Collection System <onboarding@resend.dev>',
      to: email,
      subject: '🔐 Account Verification - Smart Collection System',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Account Verification</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
            .code-box { background: white; border: 3px solid #667eea; border-radius: 10px; padding: 25px; text-align: center; margin: 25px 0; }
            .verification-code { font-size: 36px; font-weight: bold; color: #667eea; letter-spacing: 8px; font-family: 'Courier New', monospace; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
            .warning { background: #fff3cd; border: 1px solid #ffeaa7; color: #856404; padding: 15px; border-radius: 8px; margin: 20px 0; }
            .btn { display: inline-block; padding: 12px 25px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; margin: 10px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🔐 Smart Collection System</h1>
              <p>Account Verification Required</p>
            </div>
            <div class="content">
              <h2>Welcome to Smart Collection System!</h2>
              <p>Thank you for registering. To complete your account setup, please verify your email address using the code below:</p>
              
              <div class="code-box">
                <div class="verification-code">${code}</div>
                <p style="margin: 15px 0 0 0; color: #666;">Verification Code</p>
              </div>
              
              <div class="warning">
                <strong>⚠️ Important Security Information:</strong>
                <ul style="margin: 10px 0;">
                  <li>This code will expire in <strong>10 minutes</strong></li>
                  <li>Do not share this code with anyone</li>
                  <li>If you didn't request this verification, please ignore this email</li>
                  <li>This is an automated message from our debt collection system</li>
                </ul>
              </div>
              
              <p>Once verified, you'll have access to:</p>
              <ul>
                <li>📊 Debt collection dashboard</li>
                <li>📧 Automated email campaigns</li>
                <li>📈 Collection analytics</li>
                <li>🔒 Secure account management</li>
              </ul>
              
              <p>If you have any questions, please contact our support team.</p>
            </div>
            <div class="footer">
              <p>This is an automated message from Smart Collection System.</p>
              <p>© 2024 Smart Collection System. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `Smart Collection System - Account Verification\n\nYour verification code is: ${code}\n\nThis code will expire in 10 minutes. Do not share this code with anyone.\n\nIf you didn't request this verification, please ignore this email.\n\n© 2024 Smart Collection System`
    });

    console.log(`✅ Verification code sent to ${email}`, emailData);
    res.json({ 
      success: true,
      message: 'Verification code sent to your email.',
      emailId: emailData.id
    });
  } catch (error) {
    console.error('❌ Failed to send email:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to send verification email. Please try again.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Verification endpoint - Verify code
app.post('/api/verify', (req, res) => {
  const { email, code } = req.body;

  // Validation
  if (!email || !code) {
    return res.status(400).json({ 
      success: false,
      message: 'Email and verification code are required.' 
    });
  }

  const record = verificationCodes[email];
  if (!record) {
    return res.status(400).json({ 
      success: false,
      message: 'No verification code found for this email. Please request a new code.' 
    });
  }

  // Check expiration
  if (Date.now() > record.expiresAt) {
    delete verificationCodes[email];
    return res.status(400).json({ 
      success: false,
      message: 'Verification code has expired. Please request a new code.' 
    });
  }

  // Check attempts
  if (record.attempts >= 3) {
    delete verificationCodes[email];
    return res.status(400).json({ 
      success: false,
      message: 'Too many failed attempts. Please request a new verification code.' 
    });
  }

  // Verify code
  if (String(record.code) !== String(code)) {
    record.attempts++;
    return res.status(400).json({ 
      success: false,
      message: `Invalid verification code. ${3 - record.attempts} attempts remaining.` 
    });
  }

  // Success - remove code
  delete verificationCodes[email];
  console.log(`✅ Email verified successfully: ${email}`);
  
  res.json({ 
    success: true,
    message: 'Email verified successfully! Your account is now active.',
    redirectUrl: '/dashboard-en.html'
  });
});

// Serve static files
app.get('/', (req, res) => {
  res.sendFile('login.html', { root: '.' });
});

// Export for Vercel
export default app;

// For local development
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 Smart Collection System running at http://localhost:${PORT}`);
    console.log(`📧 Resend API configured: ${process.env.RESEND_API_KEY ? 'Yes' : 'No'}`);
  });
}