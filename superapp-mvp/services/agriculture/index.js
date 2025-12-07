const express = require('express');
const app = express();
const PORT = process.env.PORT || 3021;

app.use(express.json());

app.get('/services', (req, res) => {
  res.json([
    { id: 1, service: 'Organic Vegetables', supplier: 'Jodhpur Farms', price: 50 },
    { id: 2, service: 'Plant Nursery', supplier: 'Green Gardens', price: 25 },
    { id: 3, service: 'Farming Equipment', supplier: 'Agri Tools', price: 5000 }
  ]);
});

app.post('/order', (req, res) => {
  const { serviceId, quantity, deliveryAddress } = req.body;
  res.json({ success: true, orderId: Date.now(), delivery: 'Next day delivery' });
});

app.listen(PORT, () => console.log(`Agriculture service running on port ${PORT}`));