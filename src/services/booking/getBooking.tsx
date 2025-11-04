import { axiosInstance } from "@/shared/api/axiosInstance";
import { handleApiError } from "@/shared/utils/errorHandler.utils";

// === Enums (based on your backend) ===
export enum BookingStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
  ONGOING = "ONGOING",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export enum BookingType {
  ONE_WAY = "ONE_WAY",
  ROUND_TRIP = "ROUND_TRIP",
  HOURLY = "HOURLY",
}

// === Types ===
export interface Location {
  city: string;
  address: string;
  coordinates: {
    type: "Point";
    coordinates: [number, number]; // [longitude, latitude]
  };
}

export interface PassengerDetails {
  name: string;
  phone: string;
  email?: string;
}

export interface FareDetails {
  vehicleType: string;
  bookingType: string;
  baseFare: number;
  distance: number;
  nightCharges: number;
  isNightTime: boolean;
  subtotal: number;
  gst: number;
  gstRate: string;
  totalFare: number;
  finalAmount: number;
  perKmRate: number;
  tollCharges: number;
  parkingCharges: number;
  driverAllowance: number;
  discountAmount: number;
}

export interface VehiclePopulated {
  _id: string;
  type: string;
  modelName: string;
  licensePlate: string;
  color: string;
}

export interface Booking {
  _id: string;
  id: string;
  userId: string;
  bookingType: BookingType;
  status: BookingStatus;
  pickupLocation: Location;
  dropLocation?: Location;
  startDateTime: string;
  endDateTime?: string | null;
  vehicleType: string;
  driverId?: string | null;
  vehicleId?: VehiclePopulated | null;
  passengerDetails: PassengerDetails;
  fareDetails: FareDetails;
  paymentStatus: string;
  paymentMethod: string;
  cancellation?: any | null;
  rating?: number | null;
  trip?: any | null;
  specialRequests: string[];
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
  bookingId: string;
  tripDurationMinutes?: number | null;
  __v: number;
}

export interface Pagination {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface GetMyBookingsResponse {
  success: boolean;
  message: string;
  data: Booking[];
  pagination: Pagination;
}

// === Query Params Interface ===
export interface GetMyBookingsParams {
  status?: string | BookingStatus[]; // e.g., "CONFIRMED,CANCELLED" or array
  bookingType?: BookingType;
  sortBy?: string; // e.g., "-createdAt", "startDateTime"
  page?: number;
  limit?: number;
}

// === Service Function ===
export const getMyBookings = async (params: GetMyBookingsParams = {}): Promise<GetMyBookingsResponse> => {
  try {
    // Build query string manually to match backend expectations
    const queryParams = new URLSearchParams();

    if (params.status) {
      const statusStr = Array.isArray(params.status)
        ? params.status.join(',')
        : params.status;
      queryParams.append('status', statusStr);
    }

    if (params.bookingType) {
      queryParams.append('bookingType', params.bookingType);
    }

    if (params.sortBy) {
      queryParams.append('sortBy', params.sortBy);
    }

    if (params.page !== undefined) {
      queryParams.append('page', params.page.toString());
    }

    if (params.limit !== undefined) {
      queryParams.append('limit', params.limit.toString());
    }

    const url = `/user/getMyBookings${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;

    const response = await axiosInstance.get<GetMyBookingsResponse>(url);
    return response.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};