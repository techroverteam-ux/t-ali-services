export interface Review {
  id: string;
  userId: string;
  businessId: string;
  orderId?: string;
  rating: number; // 1-5
  comment?: string;
  images?: string[];
  response?: {
    message: string;
    timestamp: Date;
  };
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}