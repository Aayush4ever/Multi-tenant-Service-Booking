// routes/booking.routes.ts
import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import { createBooking, updateBookingStatus, getProviderBookings, getCustomerBookings } from "../controllers/booking.controller.js";

const router = Router();

// Customer: book a service
router.post("/", requireAuth, requireRole("customer"), createBooking);

// Provider: approve/reject/cancel booking
router.put("/:id/status", requireAuth, requireRole("provider"), updateBookingStatus);

// Get bookings for a provider
router.get("/provider", requireAuth, requireRole("provider"), getProviderBookings);

// Get bookings for a customer
router.get("/customer", requireAuth, requireRole("customer"), getCustomerBookings);

export default router;