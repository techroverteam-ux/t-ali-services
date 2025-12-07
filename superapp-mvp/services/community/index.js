const express = require('express');
const app = express();
const PORT = process.env.PORT || 3019;

app.use(express.json());

app.get('/services', (req, res) => {
  res.json([
    { id: 1, service: 'Birth Certificate', office: 'Municipal Corporation', fee: 50 },
    { id: 2, service: 'Ration Card', office: 'Food Department', fee: 25 },
    { id: 3, service: 'Property Tax', office: 'Revenue Department', fee: 100 }
  ]);
});

app.post('/apply', (req, res) => {
  const { serviceId, documents, applicantName } = req.body;
  res.json({ success: true, applicationId: Date.now(), status: 'submitted' });
});

app.listen(PORT, () => console.log(`Community service running on port ${PORT}`));