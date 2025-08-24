// controllers/booking.controller.ts
import { Booking } from "../models/Booking.js";
import { io } from "../server.js"; // make sure io is exported

export async function createBooking(req, res, next) {
  try {
    const { provider, service, date } = req.body;

    if (!req.user?.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!provider || !service || !date) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const booking = await Booking.create({
      customer: req.user.id, // ✅ use id instead of _id
      provider,
      service,
      date,
      status: "pending",
    });

    // Notify provider in real-time
    io.to(provider.toString()).emit("new-booking", booking);

    res.status(201).json(booking);
  } catch (err) {
    console.error("Error creating booking:", err);
    next(err);
  }
}

export async function updateBookingStatus(req, res, next) {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Notify customer in real-time
    io.to(booking.customer.toString()).emit("booking-updated", booking);

    res.json(booking);
  } catch (err) {
    console.error("Error updating booking:", err);
    next(err);
  }
}

export async function getProviderBookings(req, res, next) {
  try {
    const bookings = await Booking.find({ provider: req.user.id }).populate(
      "customer service"
    );
    res.json(bookings);
  } catch (err) {
    next(err);
  }
}

export async function getCustomerBookings(req, res, next) {
  try {
    const bookings = await Booking.find({ customer: req.user.id }).populate(
      "provider service"
    );
    res.json(bookings);
  } catch (err) {
    next(err);
  }
}