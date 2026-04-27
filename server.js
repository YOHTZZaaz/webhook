const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json());

// ✏️ Paste your destination Discord webhook URL here
const DESTINATION_WEBHOOK = 'https://discord.com/api/webhooks/1498433581192581292/cKDqfGLoG3qkExTBO8B6KOHzR8_J3s5Hr9-TWLfdc5B6fGUlODPO-lTBHLaDDivD3wjs';

app.post('/forward', async (req, res) => {
  try {
    const payload = req.body;

    // Forward the payload to the destination webhook
    const response = await fetch(DESTINATION_WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Discord error:', response.status, errorText);
      return res.status(500).json({ error: 'Failed to forward to Discord' });
    }

    console.log('✅ Message forwarded successfully');
    res.sendStatus(200);
  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check route
app.get('/', (req, res) => res.send('Webhook forwarder is running!'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Forwarder running on port ${PORT}`));
