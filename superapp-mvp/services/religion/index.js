const express = require('express');
const app = express();
const PORT = process.env.PORT || 3020;

app.use(express.json());

app.get('/places', (req, res) => {
  res.json([
    { id: 1, name: 'Mehrangarh Temple', type: 'Hindu Temple', timings: '5:00 AM - 9:00 PM' },
    { id: 2, name: 'Jama Masjid', type: 'Mosque', timings: '5:00 AM - 8:00 PM' },
    { id: 3, name: 'Gurudwara Singh Sabha', type: 'Gurudwara', timings: '4:00 AM - 10:00 PM' }
  ]);
});

app.post('/book', (req, res) => {
  const { placeId, service, date } = req.body;
  res.json({ success: true, bookingId: Date.now(), service: 'Puja booking confirmed' });
});

app.listen(PORT, () => console.log(`Religion service running on port ${PORT}`));