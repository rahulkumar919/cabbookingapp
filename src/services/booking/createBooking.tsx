// src/services/booking/createBooking.ts
import { axiosInstance } from '@/shared/api/axiosInstance';
import { handleApiError } from '@/shared/utils/errorHandler.utils';

export interface CreateBookingPayload {
  bookingType: string;
  pickupLocation: { city: string; address?: string; lat?: number; lng?: number };
  dropLocation: { city: string; address?: string; lat?: number; lng?: number };
  startDateTime: string;
  endDateTime?: string;
  vehicleType: string;
  passengerDetails?: { name: string; phone: string; email?: string };
  fareDetails: {
    vehicleType: string;
    bookingType: string;
    baseFare: number;
    distance: number;
    perKmRate: number;
    nightCharges: number;
    subtotal: number;
    gst: number;
    gstRate: string;
    totalFare: number;
    finalAmount: number;
    driverAllowance?: number;
  };
    isAdvancePayment?: boolean;
    paymentMethod?: 'CASH' | 'RAZORPAY'; 
  specialRequests?: string[];
  notes?: string;
  searchId?: string;
}

export interface BookingResponse {
  id: string;
  bookingType: string;
  status: string;
  vehicleType: string;
  startDateTime: string;
  createdAt: string;
  fareDetails: { baseFare: number; gst: number; finalAmount: number };
}

export const createBooking = async (
  payload: CreateBookingPayload
): Promise<any> => {
  try {
    const { data } = await axiosInstance.post('/bookings/createBooking', payload);
    console.log('createBooking raw →', data);

    // 1️⃣ If backend returned 'booking' object
    if (data?.data?.booking) {
      const booking = data.data.booking;
      return {
        id: booking._id || booking.id,
        bookingId: booking.bookingId,
        bookingType: booking.bookingType,
        status: booking.status,
        vehicleType: booking.vehicleType,
        startDateTime: booking.startDateTime,
        createdAt: booking.createdAt,
        fareDetails: booking.fareDetails,
        orderId: null,
        amount: booking.fareDetails?.finalAmount || null,
        currency: 'INR',
        razorpayKey: null,
        prefill: booking.passengerDetails
        
          ? {
              name: booking.passengerDetails.name,
              email: booking.passengerDetails.email,
              contact: booking.passengerDetails.phone,
            }
            
          : null,
                 isAdvancePayment: booking.isAdvancePayment ?? false, 
      };
    }

    // 2️⃣ If backend returned Razorpay payment info
    if (data?.data?.orderId) {
      return {
        id: data.data.bookingDbId,
        bookingId: data.data.bookingId,
        bookingType: data.data.fareDetails?.bookingType,
        status: 'PENDING_PAYMENT',
        vehicleType: data.data.fareDetails?.vehicleType,
        startDateTime: '', // optional
        createdAt: '',     // optional
        fareDetails: data.data.fareDetails,
        orderId: data.data.orderId,
        amount: data.data.amount,
        currency: data.data.currency,
        razorpayKey: data.data.razorpayKey,
        prefill: data.data.prefill,
                isAdvancePayment: data.data.isAdvancePayment, 
      };
    }

    throw new Error('Invalid booking response from server');
  } catch (error: any) {
    throw handleApiError(error);
  }
};

