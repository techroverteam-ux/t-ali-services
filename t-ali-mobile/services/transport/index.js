const express = require('express');
const app = express();
const PORT = process.env.PORT || 3023;

app.use(express.json());

app.get('/services', (req, res) => {
  res.json([
    { id: 1, service: 'Local Taxi', drivers: 45, avgPrice: 15 },
    { id: 2, service: 'Goods Transport', trucks: 20, avgPrice: 500 },
    { id: 3, service: 'Bus Booking', routes: 25, avgPrice: 100 }
  ]);
});

app.post('/book', (req, res) => {
  const { serviceId, pickup, destination, time } = req.body;
  res.json({ success: true, bookingId: Date.now(), driver: 'Ramesh Kumar', eta: '10 mins' });
});

app.listen(PORT, () => console.log(`Transport service running on port ${PORT}`));