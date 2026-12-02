const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: '' },
  companyName: { type: String, default: '' },
  websiteUrl: { type: String, required: true },
  service: { type: String, default: 'seo' },
  budget: { type: String, default: '5k-10k' },
  objectives: { type: String, default: '' },
  newsletterOptIn: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Lead', LeadSchema);
