const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    rider: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    driver: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    pickup: {
      address: { type: String, required: true },
      lat: { type: Number },
      lng: { type: Number },
    },
    dropoff: {
      address: { type: String, required: true },
      lat: { type: Number },
      lng: { type: Number },
    },
    vehicleType: {
      type: String,
      enum: ["economy", "comfort", "premium", "suv"],
      default: "economy",
    },
    fare: { type: Number },
    distance: { type: Number },
    duration: { type: Number },
    status: {
      type: String,
      enum: ["pending", "confirmed", "in-progress", "completed", "cancelled"],
      default: "pending",
    },
    scheduledAt: { type: Date },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
