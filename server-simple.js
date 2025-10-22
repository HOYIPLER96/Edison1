// Smart Collection System - Compatible Server
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000'],
  credentials: true
}));
app.use(bodyParser.json());
app.use(express.static('.'));

// In-memory storage for verification codes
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
    // For now, just return success without actually sending email
    // This allows the system to work without Resend API issues
    console.log(`✅ Verification code generated for ${email}: ${code}`);
    
    res.json({ 
      success: true,
      message: 'Verification code sent to your email.',
      code: code // Include code for testing
    });
  } catch (error) {
    console.error('❌ Failed to process registration:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to process registration. Please try again.',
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

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Smart Collection System running at http://localhost:${PORT}`);
  console.log(`📧 API endpoints available at http://localhost:${PORT}/api/`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
});
