import mongoose, { Schema, Document } from "mongoose";

export interface IBooking extends Document {
  customer: mongoose.Types.ObjectId;
  provider: mongoose.Types.ObjectId;
  service: mongoose.Types.ObjectId;
  status: "pending" | "approved" | "rejected" | "canceled";
  date: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    customer: { type: Schema.Types.ObjectId, ref: "User", required: true },
    provider: { type: Schema.Types.ObjectId, ref: "User", required: true },
    service: { type: Schema.Types.ObjectId, ref: "Service", required: true },
    status: { type: String, enum: ["pending", "approved", "rejected", "canceled"], default: "pending" },
    date: { type: Date, required: true },
  },
  { timestamps: true }
);

export const Booking = mongoose.model<IBooking>("Booking", BookingSchema);