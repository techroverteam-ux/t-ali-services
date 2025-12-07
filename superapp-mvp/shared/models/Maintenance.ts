export interface SystemHealth {
  id: string;
  service: string;
  status: 'healthy' | 'warning' | 'critical' | 'down';
  metrics: {
    cpu: number;
    memory: number;
    responseTime: number;
    errorRate: number;
  };
  lastCheck: Date;
}

export interface MaintenanceTask {
  id: string;
  type: 'update' | 'backup' | 'cleanup' | 'security_patch';
  status: 'scheduled' | 'running' | 'completed' | 'failed';
  scheduledAt: Date;
  completedAt?: Date;
  details: string;
  affectedServices: string[];
}

export interface PerformanceMetric {
  service: string;
  metric: string;
  value: number;
  threshold: number;
  timestamp: Date;
}