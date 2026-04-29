export type UserRole = "rider" | "driver" | "both";

export type TripStatus =
  | "searching"
  | "negotiating"
  | "accepted"
  | "pickup"
  | "in_progress"
  | "completed"
  | "cancelled";

export type MessageType =
  | "text"
  | "fare_proposal"
  | "fare_accepted"
  | "system";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface GeoPoint {
  type: "Point";
  coordinates: [number, number]; // [lng, lat]
}

// Standard API response envelope — every route returns this shape
export interface ApiResponse<T = unknown> {
  ok: boolean;
  data?: T;
  error?: string;
}

// Lean DTO types returned from API (no Mongoose document internals)
export interface UserDTO {
  _id: string;
  phone: string;
  role: UserRole;
  name: string;
  initials: string;
  profilePic?: string;
  rating: number;
  tripCount: number;
  createdAt: string;
}

export interface DriverDTO {
  _id: string;
  userId: string;
  vehicle: {
    make: string;
    model: string;
    year: number;
    color: string;
    plate: string;
    seats: number;
    photos: string[];
  };
  verified: boolean;
  online: boolean;
  currentLocation?: GeoPoint;
  earningsTotal: number;
}

export interface TripDTO {
  _id: string;
  riderId: string;
  driverId?: string;
  status: TripStatus;
  pickup: { address: string; coords: Coordinates };
  dropoff: { address: string; coords: Coordinates };
  agreedFare?: number; // integer GYD — never float
  currency: "GYD";
  startedAt?: string;
  completedAt?: string;
  riderRating?: number;
  driverRating?: number;
}

export interface MessageDTO {
  _id: string;
  tripId: string;
  senderId: string;
  type: MessageType;
  text?: string;
  proposedFare?: number; // integer GYD
  createdAt: string;
}
