// src/services/booking/verifyBookingPayment.tsx
import { axiosInstance } from '@/shared/api/axiosInstance';
import { handleApiError } from '@/shared/utils/errorHandler.utils';
import { Booking } from './booking/getBooking';


// 1. Request payload interface
export interface VerifyPaymentPayload {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
  bookingDbId: string;
}

// 2. Response interface
export interface VerifyPaymentResponse {
  booking: Booking;
  payment: any;
  message: string;
}

// 3. Service function
export const verifyBookingPayment = async (
  payload: VerifyPaymentPayload
): Promise<VerifyPaymentResponse> => {
  try {
    const { data } = await axiosInstance.post(
      '/bookings/verifyBookingPayment',
      payload
    );
    console.log('verifyBookingPayment raw response →', data);

    if (!data.data?.booking) {
      throw new Error('Invalid response from verify-payment');
    }
    
    // Backend se 'data' object ke andar poora response aata hai
    return data.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};