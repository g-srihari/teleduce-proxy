require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();

// Enable CORS for all origins (for local testing)
app.use(cors());

// Parse JSON payloads
app.use(express.json());

// POST /api/submit-lead
app.post('/api/submit-lead', async (req, res) => {
  try {
    // Your hidden Teleduce API key endpoint from .env
    const teleduceUrl = process.env.TELEDUCE_URL;

    // Forward the payload to Teleduce
    const response = await axios.post(teleduceUrl, req.body, {
      headers: { 'Content-Type': 'application/json' }
    });

    res.json({ success: true, data: response.data });
  } catch (error) {
    console.error("Error forwarding lead:", error.response?.data || error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy running on http://localhost:${PORT}`));
