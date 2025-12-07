const express = require('express');
const axios = require('axios');
const router = express.Router();

// Service endpoints mapping
const SERVICES = {
  doctor: 'http://localhost:3001',
  home: 'http://localhost:3002',
  laundry: 'http://localhost:3003',
  food: 'http://localhost:3007',
  automotive: 'http://localhost:3008',
  beauty: 'http://localhost:3009',
  education: 'http://localhost:3010',
  shopping: 'http://localhost:3011',
  travel: 'http://localhost:3012',
  entertainment: 'http://localhost:3013',
  'real-estate': 'http://localhost:3014',
  finance: 'http://localhost:3015',
  technology: 'http://localhost:3016'
};

// Generic service proxy
router.get('/:service/*', async (req, res) => {
  try {
    const { service } = req.params;
    const path = req.params[0];
    
    if (!SERVICES[service]) {
      return res.status(404).json({ error: 'Service not found' });
    }
    
    const response = await axios.get(`${SERVICES[service]}/${path}`, {
      params: req.query,
      timeout: 5000
    });
    
    res.json(response.data);
  } catch (error) {
    console.error(`Service ${req.params.service} error:`, error.message);
    res.status(500).json({ error: 'Service unavailable' });
  }
});

router.post('/:service/*', async (req, res) => {
  try {
    const { service } = req.params;
    const path = req.params[0];
    
    if (!SERVICES[service]) {
      return res.status(404).json({ error: 'Service not found' });
    }
    
    const response = await axios.post(`${SERVICES[service]}/${path}`, req.body, {
      timeout: 5000
    });
    
    res.json(response.data);
  } catch (error) {
    console.error(`Service ${req.params.service} error:`, error.message);
    res.status(500).json({ error: 'Service unavailable' });
  }
});

// Health check for all services
router.get('/health/all', async (req, res) => {
  const healthChecks = {};
  
  for (const [name, url] of Object.entries(SERVICES)) {
    try {
      await axios.get(url, { timeout: 2000 });
      healthChecks[name] = 'healthy';
    } catch (error) {
      healthChecks[name] = 'unhealthy';
    }
  }
  
  res.json(healthChecks);
});

module.exports = router;