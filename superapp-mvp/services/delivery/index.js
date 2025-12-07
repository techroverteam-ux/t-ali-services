const express = require('express');
const app = express();
const PORT = process.env.PORT || 3006;

app.use(express.json());

app.get('/partners', (req, res) => {
  res.json([
    { id: 1, name: 'Rajesh Kumar', available: true, location: { lat: 26.2389, lng: 73.0243 } },
    { id: 2, name: 'Amit Sharma', available: true, location: { lat: 26.2500, lng: 73.0400 } }
  ]);
});

app.post('/assign', (req, res) => {
  const { orderId, partnerId, pickupAddress, deliveryAddress } = req.body;
  res.json({ 
    success: true, 
    deliveryId: Date.now(),
    estimatedTime: '30 minutes',
    partner: { id: partnerId, name: 'Rajesh Kumar' }
  });
});

app.put('/track/:deliveryId', (req, res) => {
  const { location, status } = req.body;
  res.json({ success: true, updated: true });
});

app.listen(PORT, () => console.log(`Delivery service running on port ${PORT}`));