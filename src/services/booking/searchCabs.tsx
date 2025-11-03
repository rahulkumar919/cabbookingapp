import { axiosInstance } from '@/shared/api/axiosInstance';
import { handleApiError } from '@/shared/utils/errorHandler.utils';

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

// src/shared/api/searchCabs.ts

export interface FareDetails {
  baseFare: number;
  gst: number;
  totalFare: number;
  finalAmount: number;
  perKmRate: number;
  gstRate: string;
  estimatedTravelTime: string;
  breakdown: {
    calculation: string;
    gst: string;
    total: string;
  };
  inclusions: string[];
  exclusions: string[];
}

export interface CabOption {
  vehicleType: string;
  displayName: string;
  modelExamples: string[];
  capacity: {
    passengers: number;
    luggage: number;
  };
  features: string[];
  fareDetails: FareDetails;
  recommended: boolean;
  available: boolean;
  description: string;
  savings?: string | null;
  bestFor: string;
}

export interface SearchCabsResponse {
  searchId: string;
  from: string;
  to: string;
  date: string;
  type: string;
  distance: number;
  distanceSource: string;
  options: CabOption[];
  validUntil: string;
  timestamp: string;
  hasCoordinatesInput: boolean;
}

// src/shared/api/searchCabs.ts
export const searchCabs = async (
  payload: SearchCabsPayload
): Promise<SearchCabsResponse> => {
  try {
    const { data } = await axiosInstance.post('/bookings/search', payload);
    console.log('searchCabs raw →', data);

    const result = data?.data;
    if (!result?.searchId) throw new Error('Invalid search result payload');

    console.log('searchCabs final result →', JSON.stringify(result, null, 2));
    return result;
  } catch (error: any) {
    // This will show toast + re-throw a handled error
    throw handleApiError(error);
  }
};
