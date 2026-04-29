import mongoose, { Schema, Document, Model, Types } from "mongoose";
import type { MessageType } from "../lib/types";

export interface IMessage extends Document {
  tripId:       Types.ObjectId;
  senderId:     Types.ObjectId;
  type:         MessageType;
  text?:        string;
  proposedFare?: number; // integer GYD
  createdAt:    Date;
}

const MessageSchema = new Schema<IMessage>(
  {
    tripId:      { type: Schema.Types.ObjectId, ref: "Trip", required: true },
    senderId:    { type: Schema.Types.ObjectId, ref: "User", required: true },
    type:        { type: String, enum: ["text","fare_proposal","fare_accepted","system"], default: "text" },
    text:        { type: String, trim: true },
    proposedFare:{ type: Number, min: 0 }, // integer GYD
  },
  { timestamps: true, updatedAt: false }
);

MessageSchema.index({ tripId: 1, createdAt: 1 });

export const Message: Model<IMessage> =
  mongoose.models.Message ?? mongoose.model<IMessage>("Message", MessageSchema);
