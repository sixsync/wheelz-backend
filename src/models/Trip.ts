import mongoose, { Schema, Document, Model, Types } from "mongoose";
import type { TripStatus } from "../lib/types";

export interface ITrip extends Document {
  riderId: Types.ObjectId;
  driverId?: Types.ObjectId;
  status: TripStatus;
  pickup:  { address: string; coords: { lat: number; lng: number } };
  dropoff: { address: string; coords: { lat: number; lng: number } };
  agreedFare?: number; // integer GYD — never float
  currency: "GYD";
  startedAt?: Date;
  completedAt?: Date;
  riderRating?: number;
  driverRating?: number;
  route: Array<{ lat: number; lng: number }>;
  createdAt: Date;
  updatedAt: Date;
}

const CoordSchema = new Schema(
  { lat: { type: Number, required: true }, lng: { type: Number, required: true } },
  { _id: false }
);

const TripSchema = new Schema<ITrip>(
  {
    riderId:  { type: Schema.Types.ObjectId, ref: "User", required: true },
    driverId: { type: Schema.Types.ObjectId, ref: "User" },
    status: {
      type: String,
      enum: ["searching","negotiating","accepted","pickup","in_progress","completed","cancelled"],
      default: "searching",
    },
    pickup:  { address: { type: String, required: true }, coords: CoordSchema },
    dropoff: { address: { type: String, required: true }, coords: CoordSchema },
    agreedFare:   { type: Number, min: 0 }, // integer GYD
    currency:     { type: String, default: "GYD" },
    startedAt:    { type: Date },
    completedAt:  { type: Date },
    riderRating:  { type: Number, min: 1, max: 5 },
    driverRating: { type: Number, min: 1, max: 5 },
    route: [{ lat: Number, lng: Number, _id: false }],
  },
  { timestamps: true }
);

// Compound indexes for the most common queries
TripSchema.index({ riderId: 1, status: 1 });
TripSchema.index({ driverId: 1, status: 1 });
TripSchema.index({ status: 1, createdAt: -1 });

export const Trip: Model<ITrip> =
  mongoose.models.Trip ?? mongoose.model<ITrip>("Trip", TripSchema);
