const express = require('express');
const app = express();
const PORT = process.env.PORT || 3011;

app.use(express.json());

app.get('/stores', (req, res) => {
  res.json([
    { id: 1, name: 'Jodhpur Cloth Market', category: 'Clothing', rating: 4.3 },
    { id: 2, name: 'Electronics Hub', category: 'Electronics', rating: 4.5 },
    { id: 3, name: 'Rajasthani Handicrafts', category: 'Gifts', rating: 4.7 }
  ]);
});

app.post('/order', (req, res) => {
  const { storeId, items } = req.body;
  res.json({ success: true, orderId: Date.now() });
});

app.listen(PORT, () => console.log(`Shopping service running on port ${PORT}`));