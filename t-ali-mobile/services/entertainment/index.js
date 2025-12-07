const express = require('express');
const app = express();
const PORT = process.env.PORT || 3013;

app.use(express.json());

app.get('/events', (req, res) => {
  res.json([
    { id: 1, name: 'Rajasthani Folk Dance', venue: 'Mehrangarh Fort', price: 500 },
    { id: 2, name: 'Movie: Latest Bollywood', venue: 'PVR Cinema', price: 200 },
    { id: 3, name: 'Desert Safari', venue: 'Sam Sand Dunes', price: 1500 }
  ]);
});

app.post('/book', (req, res) => {
  const { eventId, tickets } = req.body;
  res.json({ success: true, ticketId: Date.now() });
});

app.listen(PORT, () => console.log(`Entertainment service running on port ${PORT}`));