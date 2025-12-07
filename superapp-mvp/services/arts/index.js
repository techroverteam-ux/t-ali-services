const express = require('express');
const app = express();
const PORT = process.env.PORT || 3018;

app.use(express.json());

app.get('/events', (req, res) => {
  res.json([
    { id: 1, event: 'Rajasthani Art Exhibition', venue: 'Jaswant Thada', price: 100 },
    { id: 2, event: 'Classical Music Concert', venue: 'Umaid Bhawan', price: 500 },
    { id: 3, event: 'Pottery Workshop', venue: 'Blue City Arts', price: 300 }
  ]);
});

app.post('/book', (req, res) => {
  const { eventId, tickets } = req.body;
  res.json({ success: true, bookingId: Date.now(), venue: 'Cultural Center' });
});

app.listen(PORT, () => console.log(`Arts service running on port ${PORT}`));