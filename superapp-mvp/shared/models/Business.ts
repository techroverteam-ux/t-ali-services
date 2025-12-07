export interface Business {
  id: string;
  name: string;
  description: string;
  category: string;
  subcategory: string;
  ownerId: string;
  phone: string;
  email?: string;
  address: {
    street: string;
    area: string;
    city: string;
    pincode: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  images: string[];
  rating: number;
  reviewCount: number;
  status: 'open' | 'closed' | 'busy' | 'temporarily_closed';
  workingHours: {
    [key: string]: {
      open: string;
      close: string;
      isOpen: boolean;
    };
  };
  services: Service[];
  products: Product[];
  isVerified: boolean;
  documents: {
    gst?: string;
    license?: string;
    aadhaar?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration?: number; // in minutes
  isAvailable: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  inStock: boolean;
  quantity?: number;
}