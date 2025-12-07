const express = require('express');
const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());

// Home services
app.get('/services', (req, res) => {
  res.json([
    { id: 1, service: 'Plumber', price: 300, available: true },
    { id: 2, service: 'Electrician', price: 400, available: true },
    { id: 3, service: 'Cleaning', price: 200, available: true }
  ]);
});

app.post('/book', (req, res) => {
  const { serviceId, address, time } = req.body;
  res.json({ success: true, bookingId: Date.now(), message: 'Service booked' });
});

app.listen(PORT, () => console.log(`Home service running on port ${PORT}`));