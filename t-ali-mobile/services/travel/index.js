const express = require('express');
const app = express();
const PORT = process.env.PORT || 3012;

app.use(express.json());

app.get('/hotels', (req, res) => {
  res.json([
    { id: 1, name: 'Heritage Hotel', price: 2500, rating: 4.6 },
    { id: 2, name: 'Budget Inn', price: 800, rating: 4.1 },
    { id: 3, name: 'Palace Resort', price: 5000, rating: 4.9 }
  ]);
});

app.post('/book', (req, res) => {
  const { hotelId, checkIn, checkOut } = req.body;
  res.json({ success: true, bookingId: Date.now() });
});

app.listen(PORT, () => console.log(`Travel service running on port ${PORT}`));