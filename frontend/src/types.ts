export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  balance: number;
  amountOwed: number;
}

export type ScreenState = 'WELCOME' | 'CUSTOMER_INFO' | 'PAYMENT' | 'SUCCESS' | 'FAILURE';

export interface PaymentResult {
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  reference: string;
  amount: number;
  customerId: string;
  reason?: string;
  timestamp: string;
  message?: string;
}
