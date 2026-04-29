import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IDriver extends Document {
  userId: Types.ObjectId;
  vehicle: {
    make: string;
    model: string;
    year: number;
    color: string;
    plate: string;
    seats: number;
    photos: string[];
  };
  documents: {
    license?: string;
    registration?: string;
    insurance?: string;
  };
  verified: boolean;
  online: boolean;
  currentLocation?: {
    type: "Point";
    coordinates: [number, number]; // [lng, lat]
  };
  workZones: string[];
  earningsTotal: number;
  createdAt: Date;
  updatedAt: Date;
}

const DriverSchema = new Schema<IDriver>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    vehicle: {
      make:   { type: String, required: true, trim: true },
      model:  { type: String, required: true, trim: true },
      year:   { type: Number, required: true },
      color:  { type: String, required: true, trim: true },
      plate:  { type: String, required: true, uppercase: true, trim: true },
      seats:  { type: Number, default: 4, min: 1, max: 12 },
      photos: [{ type: String }],
    },
    documents: {
      license:      { type: String },
      registration: { type: String },
      insurance:    { type: String },
    },
    verified:      { type: Boolean, default: false },
    online:        { type: Boolean, default: false, index: true },
    currentLocation: {
      type: {
        type:        { type: String, enum: ["Point"], default: "Point" },
        coordinates: { type: [Number], required: true },
      },
      default: undefined,
    },
    workZones:     [{ type: String }],
    earningsTotal: { type: Number, default: 0, min: 0 }, // integer GYD
  },
  { timestamps: true }
);

// Critical: 2dsphere index enables $near / $geoWithin queries
DriverSchema.index({ currentLocation: "2dsphere" });

export const Driver: Model<IDriver> =
  mongoose.models.Driver ?? mongoose.model<IDriver>("Driver", DriverSchema);
