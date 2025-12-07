const express = require('express');
const app = express();
const PORT = process.env.PORT || 3016;

app.use(express.json());

app.get('/services', (req, res) => {
  res.json([
    { id: 1, service: 'Mobile Repair', shops: 12, avgPrice: 500 },
    { id: 2, service: 'Computer Repair', shops: 8, avgPrice: 800 },
    { id: 3, service: 'Web Development', freelancers: 15, avgPrice: 15000 }
  ]);
});

app.post('/book', (req, res) => {
  const { serviceId, deviceType, issue } = req.body;
  res.json({ success: true, ticketId: Date.now() });
});

app.listen(PORT, () => console.log(`Technology service running on port ${PORT}`));