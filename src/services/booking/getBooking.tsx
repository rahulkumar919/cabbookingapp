import { axiosInstance } from "@/shared/api/axiosInstance";
import { handleApiError } from "@/shared/utils/errorHandler.utils";

/* -------------------------------------------------------------------------- */
/*                                 ENUMS                                      */
/* -------------------------------------------------------------------------- */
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
  AIRPORT_PICKUP = "AIRPORT_PICKUP",
  AIRPORT_DROP = "AIRPORT_DROP",
}

/* -------------------------------------------------------------------------- */
/*                               LABEL MAP                                    */
/* -------------------------------------------------------------------------- */
export const BOOKING_TYPE_LABELS: Record<string, string> = {
  ONE_WAY: "One Way Trip",
  ROUND_TRIP: "Round Trip",
  HOURLY: "Hourly Rental",
  AIRPORT_PICKUP: "Airport Pickup",
  AIRPORT_DROP: "Airport Drop",
};

/* -------------------------------------------------------------------------- */
/*                                 TYPES                                      */
/* -------------------------------------------------------------------------- */
export interface Location {
  city: string;
  address: string;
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
  nightCharges?: number;
  isNightTime?: boolean;
  subtotal: number;
  gst: number;
  gstRate: string;
  totalFare: number;
  finalAmount: number;
  perKmRate?: number;
  estimatedTravelTime?: string;
  extraKm?: number;
  extraKmCharge?: number;
  tollCharges?: number;
  stateTax?: number;
  parkingCharges?: number;
  driverAllowance?: number;
  discountAmount?: number;
  addOnsTotal?: number;
  minFareApplied?: boolean;
  duration?: any | null;
}

export interface Payment {
  _id: string;
  amount: number;
  status: "PENDING" | "COMPLETED" | "FAILED";
  method: "RAZORPAY" | "UPI" | "CASH";
}

export interface Booking {
  _id: string;
  userId: string;
  bookingType: BookingType | "AIRPORT_DROP" | "ROUND_TRIP"; // backend sends strings
  status: BookingStatus;
  pickupLocation: Location;
  dropLocation: Location;
  startDateTime: string;               // ISO string
  endDateTime?: string | null;
  vehicleType: string;                 // SEDAN, SUV, HATCHBACK, PREMIUM_SEDAN …
  driverId?: string | null;
  vehicleId?: string | null;
  passengerDetails: PassengerDetails;
  fareDetails: FareDetails;
  paymentId: Payment;
  cancellation?: any | null;
  rating?: number | null;
  trip?: any | null;
  specialRequests: string[];
  notes?: string | null;
  addOnServices: any[];
  createdAt: string;
  updatedAt: string;
  bookingId: string;                   // e.g. "BKMHSWPV1FYNQP"
}

export interface Pagination {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface GetAllBookingsResponse {
  success: boolean;
  message: string;
  data: Booking[];
  pagination: Pagination;
}

/* -------------------------------------------------------------------------- */
/*                             QUERY PARAMS                                   */
/* -------------------------------------------------------------------------- */
export interface GetAllBookingsParams {
  status?: BookingStatus | BookingStatus[];
  bookingType?: BookingType | string;
  sortBy?: string;      // e.g. "-createdAt"
  page?: number;
  limit?: number;
}

/* -------------------------------------------------------------------------- */
/*                               SERVICE                                      */
/* -------------------------------------------------------------------------- */
export const getAllBookings = async (
  params: GetAllBookingsParams = {}
): Promise<GetAllBookingsResponse> => {
  try {
    const query = new URLSearchParams();

    if (params.status) {
      const s = Array.isArray(params.status) ? params.status.join(",") : params.status;
      query.append("status", s);
    }
    if (params.bookingType) query.append("bookingType", params.bookingType as string);
    if (params.sortBy) query.append("sortBy", params.sortBy);
    if (params.page !== undefined) query.append("page", params.page.toString());
    if (params.limit !== undefined) query.append("limit", params.limit.toString());

    const url = `/bookings/getAllBookings${query.toString() ? `?${query.toString()}` : ""}`;

    const response = await axiosInstance.get<GetAllBookingsResponse>(url, {
      // The token you showed in Postman – keep it in the interceptor or pass manually
      // headers: { Authorization: `Bearer ${YOUR_TOKEN}` },
    });

    return response.data;
  } catch (error: any) {
    throw handleApiError(error);
  }
};