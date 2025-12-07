const express = require('express');
const app = express();
const PORT = process.env.PORT || 3004;

app.use(express.json());

app.post('/process', (req, res) => {
  const { amount, method, orderId } = req.body;
  res.json({ 
    success: true, 
    transactionId: `TXN${Date.now()}`,
    status: 'completed',
    amount 
  });
});

app.get('/status/:transactionId', (req, res) => {
  res.json({ 
    transactionId: req.params.transactionId,
    status: 'completed'
  });
});

app.listen(PORT, () => console.log(`Payment service running on port ${PORT}`));