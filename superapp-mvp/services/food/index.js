const express = require('express');
const app = express();
const PORT = process.env.PORT || 3007;

app.use(express.json());

app.get('/restaurants', (req, res) => {
  res.json([
    { id: 1, name: 'Rajasthani Thali House', cuisine: 'Rajasthani', rating: 4.5, delivery: true },
    { id: 2, name: 'Kachori Corner', cuisine: 'Street Food', rating: 4.2, delivery: true },
    { id: 3, name: 'Ghevar Palace', cuisine: 'Sweets', rating: 4.8, delivery: true }
  ]);
});

app.post('/order', (req, res) => {
  const { restaurantId, items, address } = req.body;
  res.json({ success: true, orderId: Date.now(), estimatedTime: '30 mins' });
});

app.listen(PORT, () => console.log(`Food service running on port ${PORT}`));