const express = require('express');
const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());

// Laundry services
app.get('/services', (req, res) => {
  res.json([
    { id: 1, service: 'Wash & Fold', price: 50, per: 'kg' },
    { id: 2, service: 'Dry Clean', price: 100, per: 'piece' },
    { id: 3, service: 'Iron Only', price: 20, per: 'piece' }
  ]);
});

app.post('/order', (req, res) => {
  const { items, pickupAddress, deliveryTime } = req.body;
  res.json({ success: true, orderId: Date.now(), message: 'Laundry order placed' });
});

app.listen(PORT, () => console.log(`Laundry service running on port ${PORT}`));