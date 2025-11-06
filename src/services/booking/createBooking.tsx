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
): Promise<BookingResponse> => {
  try {
    const { data } = await axiosInstance.post('/bookings/createBooking', payload);
    console.log('createBooking raw →', data);

const booking = data?.data?.booking;

if (!booking?._id && !booking?.id) throw new Error('Invalid booking response');

    return booking;
  } catch (error: any) {
    throw handleApiError(error);
  }
};