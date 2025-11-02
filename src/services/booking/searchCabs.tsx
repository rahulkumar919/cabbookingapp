import { axiosInstance } from '@/shared/api/axiosInstance';

export interface SearchCabsPayload {
  from: string;
  to: string;
  type: string;
  date?: string;
  startDateTime?: string;
  distance?: number;
  fromCoordinates?: { lat: number; lng: number };
  toCoordinates?: { lat: number; lng: number };
}

export interface CabOption {
  vehicleType: string;
  baseFare: number;
  gst: number;
  totalFare: number;
  estimatedTime: string;
}

export interface SearchCabsResponse {
  searchId: string;
  options: CabOption[];
}

export const searchCabs = async (
  payload: SearchCabsPayload
): Promise<SearchCabsResponse> => {
  const { data } = await axiosInstance.post('/bookings/search', payload);
  console.log('searchCabs raw →', data);

  // API shape: { success, message, data: { searchId, options } }
  const result = data?.data;
  if (!result?.searchId) throw new Error('Invalid search result payload');

  return result;
};
