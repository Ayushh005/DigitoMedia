const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/digitomedia';

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection attempt (non-blocking)
mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 2000 })
  .then(() => console.log(' Connected to MongoDB at ' + MONGODB_URI))
  .catch((err) => {
    console.log('ℹ️ MongoDB not detected locally; running in high-speed local data mode.');
  });

// API Routes
app.use('/api', require('./routes/api'));

// Serve static frontend files if built
const clientDist = path.join(__dirname, '../client/dist');
app.use(express.static(clientDist));
app.get('*', (req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'), (err) => {
    if (err) {
      res.send(`
        <!DOCTYPE html>
        <html>
        <head><title>DigitoMedia MERN API</title></head>
        <body style="font-family: sans-serif; background: #0F0A1C; color: #fff; padding: 40px; text-align: center;">
          <h1 style="color: #06B6D4;">DigitoMedia MERN Backend Active</h1>
          <p>API endpoints running on port ${PORT}:</p>
          <ul style="list-style: none; padding: 0;">
            <li><code>POST /api/audit</code> - Schedule free AI audit</li>
            <li><code>POST /api/newsletter</code> - Performance pulse newsletter</li>
            <li><code>GET /api/stats</code> - Engine telemetry</li>
          </ul>
        </body>
        </html>
      `);
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 DigitoMedia MERN Server listening on http://localhost:${PORT}`);
});
