import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface ISavedPlace extends Document {
  userId:  Types.ObjectId;
  label:   string;
  address: string;
  coords:  { lat: number; lng: number };
  icon:    string;
  createdAt: Date;
}

const SavedPlaceSchema = new Schema<ISavedPlace>(
  {
    userId:  { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    label:   { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    coords:  {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    icon: { type: String, default: "📍" },
  },
  { timestamps: true }
);

export const SavedPlace: Model<ISavedPlace> =
  mongoose.models.SavedPlace ??
  mongoose.model<ISavedPlace>("SavedPlace", SavedPlaceSchema);
