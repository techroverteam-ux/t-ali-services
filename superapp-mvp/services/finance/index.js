const express = require('express');
const app = express();
const PORT = process.env.PORT || 3015;

app.use(express.json());

app.get('/services', (req, res) => {
  res.json([
    { id: 1, service: 'Personal Loan', bank: 'SBI', rate: '10.5%' },
    { id: 2, service: 'Insurance', company: 'LIC', premium: 5000 },
    { id: 3, service: 'Investment', type: 'Mutual Fund', returns: '12%' }
  ]);
});

app.post('/apply', (req, res) => {
  const { serviceId, amount, customerDetails } = req.body;
  res.json({ success: true, applicationId: Date.now() });
});

app.listen(PORT, () => console.log(`Finance service running on port ${PORT}`));