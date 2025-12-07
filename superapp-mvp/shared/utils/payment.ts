export interface PaymentRequest {
  amount: number;
  currency: string;
  userId: string;
  bookingId: string;
}

export const processPayment = async (paymentData: PaymentRequest): Promise<boolean> => {
  // Payment processing logic
  return true;
};