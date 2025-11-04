import { axiosInstance } from '@/shared/api/axiosInstance';
import { handleApiError } from '@/shared/utils/errorHandler.utils';

export interface BookingDetails {
  id: string;
  bookingType: string;
  pickupLocation: { city: string; address?: string };
  dropLocation: { city: string; address?: string };
  startDateTime: string;
  endDateTime?: string;
  vehicleType: string;
  status: string;
  fareDetails: { baseFare: number; gst: number; finalAmount: number };
  createdAt: string;
  updatedAt: string;
}

export const getBooking = async (id: string): Promise<BookingDetails> => {
    try {
  const { data } = await axiosInstance.get(`/bookings/${id}`);
  console.log('getBooking raw →', data);

  // API shape: { success, message, data: { …booking } }
  const booking = data?.data;
  if (!booking?.id) 
    
    throw new Error('Invalid booking details payload');

  return booking;
   } catch (error: any) {
      // This will show toast + re-throw a handled error
      throw handleApiError(error);
    }
};
