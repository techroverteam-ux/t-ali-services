const express = require('express');
const app = express();
const PORT = process.env.PORT || 3022;

app.use(express.json());

app.get('/services', (req, res) => {
  res.json([
    { id: 1, service: 'Construction Materials', suppliers: 8, avgPrice: 50000 },
    { id: 2, service: 'Industrial Equipment', suppliers: 5, avgPrice: 200000 },
    { id: 3, service: 'Wholesale Goods', suppliers: 12, avgPrice: 10000 }
  ]);
});

app.post('/quote', (req, res) => {
  const { serviceId, quantity, specifications } = req.body;
  res.json({ success: true, quoteId: Date.now(), estimatedPrice: 75000 });
});

app.listen(PORT, () => console.log(`Industrial service running on port ${PORT}`));