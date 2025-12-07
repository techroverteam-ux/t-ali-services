const express = require('express');
const app = express();
const PORT = process.env.PORT || 3008;

app.use(express.json());

app.get('/services', (req, res) => {
  res.json([
    { id: 1, service: 'Car Repair', shops: 15, avgPrice: 500 },
    { id: 2, service: 'Car Wash', shops: 8, avgPrice: 200 },
    { id: 3, service: 'Tire Service', shops: 6, avgPrice: 300 }
  ]);
});

app.post('/book', (req, res) => {
  const { serviceId, vehicleType, location } = req.body;
  res.json({ success: true, bookingId: Date.now(), mechanic: 'Ramesh Auto Works' });
});

app.listen(PORT, () => console.log(`Automotive service running on port ${PORT}`));