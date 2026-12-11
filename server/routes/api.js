const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

let Lead, Newsletter;
try {
  Lead = require('../models/Lead');
  Newsletter = require('../models/Newsletter');
} catch (e) {
  // Models loaded conditionally
}

// Local fallback file storage if MongoDB is not active
const DB_FILE = path.join(__dirname, '../data.json');
function saveFallback(type, data) {
  try {
    let current = { leads: [], subscribers: [] };
    if (fs.existsSync(DB_FILE)) {
      current = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
    }
    if (type === 'lead') {
      current.leads.push({ id: Date.now(), ...data, createdAt: new Date() });
    } else if (type === 'subscriber') {
      current.subscribers.push({ id: Date.now(), ...data, subscribedAt: new Date() });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(current, null, 2));
  } catch (err) {
    console.error('Fallback store error:', err);
  }
}

// POST /api/training-waitlist - Register student/internship waitlist lead
router.post('/training-waitlist', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, currentStatus, track, mode, goals } = req.body;

    if (!email || !firstName) {
      return res.status(400).json({ success: false, message: 'First name and email are required.' });
    }

    const leadData = {
      type: 'training-waitlist',
      firstName,
      lastName: lastName || '',
      email,
      phone: phone || '',
      companyName: currentStatus || 'student',
      websiteUrl: 'academy-waitlist',
      service: track || 'full-program',
      budget: mode || 'online-live',
      objectives: goals || '',
      newsletterOptIn: false,
    };

    if (Lead && Lead.db && Lead.db.readyState === 1) {
      const newLead = new Lead(leadData);
      await newLead.save();
    } else {
      saveFallback('lead', leadData);
    }

    return res.status(201).json({
      success: true,
      message: 'Registered for early access waitlist',
      data: {
        telemetryId: `ACAD-${Math.floor(1000 + Math.random() * 9000)}`,
      },
    });
  } catch (err) {
    console.error('Training waitlist error:', err);
    return res.status(500).json({ success: false, message: 'Server error while saving waitlist registration.' });
  }
});

// POST /api/audit - Register audit lead
router.post('/audit', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, companyName, websiteUrl, service, budget, objectives, newsletterOptIn } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Email is required.' });
    }

    const leadData = {
      firstName: firstName || 'Valued',
      lastName: lastName || 'Client',
      email,
      phone: phone || '',
      companyName: companyName || '',
      websiteUrl,
      service: service || 'seo',
      budget: budget || '5k-10k',
      objectives: objectives || '',
      newsletterOptIn: !!newsletterOptIn
    };

    // Try saving to MongoDB if connected
    if (Lead && Lead.db && Lead.db.readyState === 1) {
      const newLead = new Lead(leadData);
      await newLead.save();
    } else {
      saveFallback('lead', leadData);
    }

    console.log(`[Audit Lead Registered]: ${email} | ${websiteUrl} | Service: ${service}`);

    return res.status(201).json({
      success: true,
      message: 'Audit request registered successfully. Our senior AI strategist will contact you within 4 hours.',
      data: {
        website: websiteUrl,
        estimatedTurnaround: '4 hours',
        telemetryId: 'AUD-' + Math.floor(100000 + Math.random() * 900000)
      }
    });
  } catch (error) {
    console.error('Error submitting audit lead:', error);
    return res.status(500).json({ success: false, message: 'Internal server error processing audit request.' });
  }
});

// POST /api/newsletter - Subscribe email
router.post('/newsletter', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !email.includes('@')) {
      return res.status(400).json({ success: false, message: 'Valid email required.' });
    }

    if (Newsletter && Newsletter.db && Newsletter.db.readyState === 1) {
      await Newsletter.findOneAndUpdate(
        { email },
        { email, subscribedAt: new Date() },
        { upsert: true, new: true }
      );
    } else {
      saveFallback('subscriber', { email });
    }

    console.log(`[Newsletter Subscribed]: ${email}`);
    return res.status(200).json({
      success: true,
      message: 'Subscribed to Performance Pulse insights!'
    });
  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    return res.status(500).json({ success: false, message: 'Internal server error.' });
  }
});

// GET /api/stats - Live telemetry endpoint
router.get('/stats', (req, res) => {
  res.json({
    engineVersion: 'AI ENGINE V3.2 LIVE',
    dailyDataPoints: '50M+',
    predictionAccuracy: '99.8%',
    averageRoas: '4.8x',
    activeCampaigns: 500,
    serverStatus: 'Operational',
    uptime: process.uptime()
  });
});

module.exports = router;
