export interface User {
  id: string;
  email?: string;
  name: string;
  phone: string;
  role: 'customer' | 'business_owner' | 'delivery_partner' | 'admin';
  isGuest?: boolean;
  emergencyContacts?: EmergencyContact[];
  addresses?: Address[];
  defaultPaymentMethod?: string;
  preferences?: {
    language: 'hindi' | 'english' | 'marwari';
    notifications: boolean;
    location: boolean;
  };
  location?: Location;
  isOnline: boolean;
  lastSeen: Date;
  loyaltyPoints?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  id: string;
  label: string; // home, work, other
  street: string;
  area: string;
  city: string;
  pincode: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  isDefault: boolean;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  relationship: string;
}

export interface Location {
  lat: number;
  lng: number;
  address?: string;
}