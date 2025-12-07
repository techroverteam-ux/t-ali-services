export interface SecurityEvent {
  id: string;
  userId: string;
  type: 'login_attempt' | 'suspicious_activity' | 'data_breach' | 'unauthorized_access';
  severity: 'low' | 'medium' | 'high' | 'critical';
  details: any;
  ipAddress: string;
  deviceInfo: string;
  resolved: boolean;
  timestamp: Date;
}

export interface BiometricAuth {
  userId: string;
  type: 'fingerprint' | 'face_id' | 'voice';
  enabled: boolean;
  lastUsed: Date;
}

export interface DeviceSession {
  id: string;
  userId: string;
  deviceId: string;
  deviceName: string;
  platform: string;
  trusted: boolean;
  lastActivity: Date;
  location: { lat: number; lng: number; };
}