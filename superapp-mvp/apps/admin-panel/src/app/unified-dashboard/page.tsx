'use client';
import { useState, useEffect } from 'react';

interface UnifiedMetrics {
  security: {
    activeThreats: number;
    blockedAttempts: number;
    trustedDevices: number;
    securityScore: number;
  };
  maintenance: {
    systemHealth: number;
    pendingTasks: number;
    uptime: number;
    lastBackup: string;
  };
  performance: {
    responseTime: number;
    errorRate: number;
    activeUsers: number;
    serverLoad: number;
  };
  tracking: {
    activeBookings: number;
    providersOnline: number;
    emergencyAlerts: number;
    locationUpdates: number;
  };
}

export default function UnifiedDashboard() {
  const [metrics, setMetrics] = useState<UnifiedMetrics>({
    security: { activeThreats: 2, blockedAttempts: 15, trustedDevices: 234, securityScore: 95 },
    maintenance: { systemHealth: 98, pendingTasks: 3, uptime: 99.9, lastBackup: '2 hours ago' },
    performance: { responseTime: 120, errorRate: 0.02, activeUsers: 1250, serverLoad: 65 },
    tracking: { activeBookings: 45, providersOnline: 89, emergencyAlerts: 1, locationUpdates: 2340 }
  });

  const [systemAlerts, setSystemAlerts] = useState([
    { id: 1, type: 'security', message: 'Suspicious login attempt blocked', severity: 'medium', time: '2 min ago' },
    { id: 2, type: 'maintenance', message: 'Database backup completed', severity: 'info', time: '1 hour ago' },
    { id: 3, type: 'emergency', message: 'Emergency alert resolved', severity: 'high', time: '5 min ago' }
  ]);

  const SecurityOverview = () => (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-bold mb-4 flex items-center">
        <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
        Security Center
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-4 bg-red-50 rounded">
          <div className="text-2xl font-bold text-red-600">{metrics.security.activeThreats}</div>
          <div className="text-sm text-gray-600">Active Threats</div>
        </div>
        <div className="text-center p-4 bg-yellow-50 rounded">
          <div className="text-2xl font-bold text-yellow-600">{metrics.security.blockedAttempts}</div>
          <div className="text-sm text-gray-600">Blocked Today</div>
        </div>
        <div className="text-center p-4 bg-green-50 rounded">
          <div className="text-2xl font-bold text-green-600">{metrics.security.trustedDevices}</div>
          <div className="text-sm text-gray-600">Trusted Devices</div>
        </div>
        <div className="text-center p-4 bg-blue-50 rounded">
          <div className="text-2xl font-bold text-blue-600">{metrics.security.securityScore}%</div>
          <div className="text-sm text-gray-600">Security Score</div>
        </div>
      </div>
    </div>
  );

  const MaintenanceOverview = () => (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-bold mb-4 flex items-center">
        <span className="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
        System Maintenance
      </h3>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span>System Health</span>
          <div className="flex items-center">
            <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
              <div className="bg-green-500 h-2 rounded-full" style={{width: `${metrics.maintenance.systemHealth}%`}}></div>
            </div>
            <span className="text-sm font-bold">{metrics.maintenance.systemHealth}%</span>
          </div>
        </div>
        <div className="flex justify-between">
          <span>Pending Tasks</span>
          <span className="font-bold text-orange-600">{metrics.maintenance.pendingTasks}</span>
        </div>
        <div className="flex justify-between">
          <span>Uptime</span>
          <span className="font-bold text-green-600">{metrics.maintenance.uptime}%</span>
        </div>
        <div className="flex justify-between">
          <span>Last Backup</span>
          <span className="text-sm text-gray-600">{metrics.maintenance.lastBackup}</span>
        </div>
      </div>
    </div>
  );

  const PerformanceMetrics = () => (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-bold mb-4 flex items-center">
        <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
        Performance Metrics
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-3 border rounded">
          <div className="text-xl font-bold text-blue-600">{metrics.performance.responseTime}ms</div>
          <div className="text-xs text-gray-600">Avg Response</div>
        </div>
        <div className="text-center p-3 border rounded">
          <div className="text-xl font-bold text-green-600">{metrics.performance.errorRate}%</div>
          <div className="text-xs text-gray-600">Error Rate</div>
        </div>
        <div className="text-center p-3 border rounded">
          <div className="text-xl font-bold text-purple-600">{metrics.performance.activeUsers}</div>
          <div className="text-xs text-gray-600">Active Users</div>
        </div>
        <div className="text-center p-3 border rounded">
          <div className="text-xl font-bold text-orange-600">{metrics.performance.serverLoad}%</div>
          <div className="text-xs text-gray-600">Server Load</div>
        </div>
      </div>
    </div>
  );

  const RealTimeTracking = () => (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-bold mb-4 flex items-center">
        <span className="w-3 h-3 bg-purple-500 rounded-full mr-2"></span>
        Real-Time Tracking
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-4 bg-blue-50 rounded">
          <div className="text-2xl font-bold text-blue-600">{metrics.tracking.activeBookings}</div>
          <div className="text-sm text-gray-600">Active Bookings</div>
        </div>
        <div className="text-center p-4 bg-green-50 rounded">
          <div className="text-2xl font-bold text-green-600">{metrics.tracking.providersOnline}</div>
          <div className="text-sm text-gray-600">Providers Online</div>
        </div>
        <div className="text-center p-4 bg-red-50 rounded">
          <div className="text-2xl font-bold text-red-600">{metrics.tracking.emergencyAlerts}</div>
          <div className="text-sm text-gray-600">Emergency Alerts</div>
        </div>
        <div className="text-center p-4 bg-purple-50 rounded">
          <div className="text-2xl font-bold text-purple-600">{metrics.tracking.locationUpdates}</div>
          <div className="text-sm text-gray-600">Location Updates</div>
        </div>
      </div>
    </div>
  );

  const SystemAlerts = () => (
    <div className="bg-white rounded-lg shadow p-6 col-span-2">
      <h3 className="text-lg font-bold mb-4">System Alerts</h3>
      <div className="space-y-3">
        {systemAlerts.map(alert => (
          <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${
            alert.severity === 'high' ? 'border-red-500 bg-red-50' :
            alert.severity === 'medium' ? 'border-yellow-500 bg-yellow-50' :
            'border-blue-500 bg-blue-50'
          }`}>
            <div className="flex justify-between items-start">
              <div>
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  alert.type === 'security' ? 'bg-red-100 text-red-800' :
                  alert.type === 'maintenance' ? 'bg-blue-100 text-blue-800' :
                  'bg-orange-100 text-orange-800'
                }`}>
                  {alert.type.toUpperCase()}
                </span>
                <p className="mt-1 text-sm">{alert.message}</p>
              </div>
              <span className="text-xs text-gray-500">{alert.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Unified Control Center</h1>
          <p className="text-gray-600">Complete system overview and management</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
          <SecurityOverview />
          <MaintenanceOverview />
          <PerformanceMetrics />
          <RealTimeTracking />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SystemAlerts />
          
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-3 bg-red-500 text-white rounded-lg text-sm font-bold">
                Emergency Override
              </button>
              <button className="p-3 bg-blue-500 text-white rounded-lg text-sm font-bold">
                System Backup
              </button>
              <button className="p-3 bg-green-500 text-white rounded-lg text-sm font-bold">
                Health Check
              </button>
              <button className="p-3 bg-purple-500 text-white rounded-lg text-sm font-bold">
                Security Scan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}