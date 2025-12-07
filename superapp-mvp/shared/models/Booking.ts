export interface Booking {
  id: string;
  userId: string;
  providerId?: string;
  serviceType: string;
  status: 'pending' | 'accepted' | 'active' | 'completed' | 'cancelled';
  scheduledAt: Date;
  location: {
    address: string;
    lat: number;
    lng: number;
  };
  emergencyAlerted: boolean;
  safetyChecks: SafetyCheck[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SafetyCheck {
  timestamp: Date;
  type: 'location_update' | 'manual_checkin' | 'emergency_alert';
  data: any;
}