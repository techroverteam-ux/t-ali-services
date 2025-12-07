const express = require('express');
const app = express();
const PORT = process.env.PORT || 3014;

app.use(express.json());

app.get('/properties', (req, res) => {
  res.json([
    { id: 1, type: 'Apartment', area: 'Ratanada', price: 5000000, bhk: 3 },
    { id: 2, type: 'House', area: 'Sardarpura', price: 8000000, bhk: 4 },
    { id: 3, type: 'Shop', area: 'Clock Tower', price: 2000000, sqft: 500 }
  ]);
});

app.post('/inquiry', (req, res) => {
  const { propertyId, customerName, phone } = req.body;
  res.json({ success: true, inquiryId: Date.now() });
});

app.listen(PORT, () => console.log(`Real Estate service running on port ${PORT}`));