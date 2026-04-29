import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IEmergencyContact extends Document {
  userId:       Types.ObjectId;
  name:         string;
  phone:        string;
  relationship: string;
  createdAt:    Date;
}

const EmergencyContactSchema = new Schema<IEmergencyContact>(
  {
    userId:       { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name:         { type: String, required: true, trim: true },
    phone:        { type: String, required: true, trim: true },
    relationship: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export const EmergencyContact: Model<IEmergencyContact> =
  mongoose.models.EmergencyContact ??
  mongoose.model<IEmergencyContact>("EmergencyContact", EmergencyContactSchema);
