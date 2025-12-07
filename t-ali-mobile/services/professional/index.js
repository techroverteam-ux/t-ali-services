const express = require('express');
const app = express();
const PORT = process.env.PORT || 3017;

app.use(express.json());

app.get('/services', (req, res) => {
  res.json([
    { id: 1, service: 'Lawyer', professionals: 25, avgPrice: 2000 },
    { id: 2, service: 'Accountant', professionals: 18, avgPrice: 1500 },
    { id: 3, service: 'IT Consultant', professionals: 12, avgPrice: 3000 }
  ]);
});

app.post('/book', (req, res) => {
  const { serviceId, date, time, description } = req.body;
  res.json({ success: true, appointmentId: Date.now(), professional: 'Sharma & Associates' });
});

app.listen(PORT, () => console.log(`Professional service running on port ${PORT}`));