import { axiosInstance } from '@/shared/api/axiosInstance';

export interface CreateBookingPayload {
  bookingType: string;
  pickupLocation: { city: string; address?: string; lat?: number; lng?: number };
  dropLocation: { city: string; address?: string; lat?: number; lng?: number };
  startDateTime: string;
  endDateTime?: string;
  vehicleType: string;
  passengerDetails?: { name: string; phone: string; email?: string };
  fareDetails: { baseFare: number; gst: number; finalAmount: number };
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
  const { data } = await axiosInstance.post('/bookings', payload);
  console.log('createBooking raw →', data);

  // API shape: { success, message, data: { …booking } }
  const booking = data?.data;
  if (!booking?.id) throw new Error('Invalid booking payload');

  return booking;
};
