export interface Alert {
  id: string;
  bookingId: string;
  type: 'location_timeout' | 'emergency' | 'safety_check' | 'provider_offline';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  resolved: boolean;
  resolvedBy?: string;
  resolvedAt?: Date;
  createdAt: Date;
}

export interface EmergencyAlert extends Alert {
  type: 'emergency';
  severity: 'critical';
  triggerLocation?: {
    lat: number;
    lng: number;
  };
  emergencyContactsNotified: boolean;
}