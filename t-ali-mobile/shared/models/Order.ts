export interface Order {
  id: string;
  userId: string;
  businessId: string;
  type: 'service' | 'product';
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  paymentMethod: 'upi' | 'card' | 'wallet' | 'cod';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  deliveryAddress?: {
    street: string;
    area: string;
    city: string;
    pincode: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  scheduledAt?: Date;
  deliveryPartnerId?: string;
  tracking?: TrackingUpdate[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  type: 'service' | 'product';
  name: string;
  price: number;
  quantity: number;
  notes?: string;
}

export interface TrackingUpdate {
  status: string;
  message: string;
  location?: {
    lat: number;
    lng: number;
  };
  timestamp: Date;
}