// Simple proxy server for Resend API
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = 3001;

// Enable CORS for all routes
app.use(cors());
app.use(express.json());

// Resend API configuration
const RESEND_API_KEY = 're_TxipqT6u_GvsVzag29EnBK7jpR6SUFYAt';
const RESEND_API_URL = 'https://api.resend.com/emails';

// Proxy endpoint for sending emails
app.post('/api/send-email', async (req, res) => {
    try {
        const { to, subject, html, code } = req.body;
        
        console.log(`📧 Sending email to: ${to}`);
        
        const response = await fetch(RESEND_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${RESEND_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from: 'onboarding@resend.dev',
                to: to,
                subject: subject,
                html: html
            })
        });

        const result = await response.json();
        
        if (response.ok) {
            console.log(`✅ Email sent successfully to ${to}`);
            res.json({ 
                success: true, 
                message: 'Email sent successfully',
                code: code 
            });
        } else {
            console.error('❌ Email sending failed:', result);
            res.status(400).json({ 
                success: false, 
                message: result.message || 'Failed to send email',
                error: result 
            });
        }
    } catch (error) {
        console.error('❌ Server error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error: ' + error.message 
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        service: 'Email Proxy Server',
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Email Proxy Server running at http://localhost:${PORT}`);
    console.log(`📧 Ready to send emails via Resend API`);
});
