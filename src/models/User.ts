import mongoose, { Schema, Document, Model } from "mongoose";
import type { UserRole } from "../lib/types";

export interface IUser extends Document {
  phone: string;
  passwordHash: string;
  role: UserRole;
  name: string;
  initials: string;
  profilePic?: string;
  rating: number;
  tripCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    phone:        { type: String, required: true, unique: true, index: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role:         { type: String, enum: ["rider", "driver", "both"], required: true },
    name:         { type: String, required: true, trim: true },
    initials:     { type: String, required: true, maxlength: 2 },
    profilePic:   { type: String },
    rating:       { type: Number, default: 5.0, min: 1, max: 5 },
    tripCount:    { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const User: Model<IUser> =
  mongoose.models.User ?? mongoose.model<IUser>("User", UserSchema);
