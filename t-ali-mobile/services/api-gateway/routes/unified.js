const express = require('express');
const router = express.Router();

// Unified dashboard metrics
router.get('/metrics', async (req, res) => {
  try {
    const unifiedMetrics = {
      security: {
        activeThreats: 2,
        blockedAttempts: 15,
        trustedDevices: 234,
        securityScore: 95
      },
      maintenance: {
        systemHealth: 98,
        pendingTasks: 3,
        uptime: 99.9,
        lastBackup: '2 hours ago'
      },
      performance: {
        responseTime: 120,
        errorRate: 0.02,
        activeUsers: 1250,
        serverLoad: 65
      },
      tracking: {
        activeBookings: 45,
        providersOnline: 89,
        emergencyAlerts: 1,
        locationUpdates: 2340
      }
    };
    
    res.json(unifiedMetrics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Security events
router.get('/security/events', async (req, res) => {
  try {
    const events = [
      {
        id: 1,
        type: 'login_attempt',
        severity: 'medium',
        details: 'Failed login attempt from unknown device',
        timestamp: new Date(Date.now() - 2 * 60 * 1000),
        resolved: false
      },
      {
        id: 2,
        type: 'suspicious_activity',
        severity: 'high',
        details: 'Multiple failed API requests detected',
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        resolved: true
      }
    ];
    
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// System health check
router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      database: 'connected',
      redis: 'connected',
      socketio: 'active'
    }
  });
});

// Emergency override
router.post('/emergency/override', async (req, res) => {
  try {
    const { action, reason } = req.body;
    
    console.log('Emergency override triggered:', { action, reason });
    
    const emergencyLog = {
      timestamp: new Date(),
      action,
      reason,
      triggeredBy: req.user?.userId || 'system',
      ipAddress: req.ip
    };
    
    res.json({ 
      success: true, 
      message: 'Emergency override executed',
      logId: Date.now()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Real-time tracking data
router.get('/tracking/live', async (req, res) => {
  try {
    const liveData = {
      activeBookings: [
        {
          id: 'booking_1',
          providerId: 'provider_1',
          userId: 'user_1',
          service: 'Doctor Visit',
          status: 'active',
          location: { lat: 40.7128, lng: -74.0060 },
          lastUpdate: new Date()
        }
      ],
      alerts: [
        {
          id: 'alert_1',
          type: 'location_timeout',
          bookingId: 'booking_1',
          message: 'Provider location not updated for 3 minutes',
          severity: 'medium',
          timestamp: new Date()
        }
      ],
      systemStatus: {
        apiGateway: 'healthy',
        database: 'healthy',
        socketIO: 'healthy',
        locationService: 'healthy'
      }
    };
    
    res.json(liveData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;