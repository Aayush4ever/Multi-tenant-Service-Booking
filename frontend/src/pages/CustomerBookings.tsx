// pages/CustomerBookings.tsx
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../features/auth/useRedux";
import { fetchServices } from "../features/services/serviceSlice";
import { createBooking, fetchCustomerBookings } from "../features/bookings/bookingSlice";
import { io } from "socket.io-client";

const socket = io("http://localhost:4000");

export default function CustomerBookings() {
  const dispatch = useAppDispatch();
  const { items: services } = useAppSelector((state) => state.services);
  const { items: bookings } = useAppSelector((state) => state.bookings);

  const [selectedService, setSelectedService] = useState("");
  const [date, setDate] = useState("");

  const userId = "customer_id_here"; // get from auth state
  useEffect(() => { socket.emit("join-room", userId); }, [userId]);

  useEffect(() => {
    dispatch(fetchServices());
    dispatch(fetchCustomerBookings());
  }, [dispatch]);

  useEffect(() => {
    socket.on("booking-updated", (updatedBooking) => {
      dispatch(fetchCustomerBookings());
      alert(`Booking ${updatedBooking.status}`);
    });
  }, []);

  const handleBook = () => {
    dispatch(createBooking({ service: selectedService, date }));
  };

  return (
    <div>
      <h1>Book a Service</h1>
      <select onChange={(e) => setSelectedService(e.target.value)}>
        <option value="">Select Service</option>
        {services.map((s) => <option key={s._id} value={s._id}>{s.title}</option>)}
      </select>
      <input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />
      <button onClick={handleBook}>Book</button>

      <h2>Your Bookings</h2>
      <ul>
        {bookings.map((b) => (
          <li key={b._id}>{b.service.title} - {b.status}</li>
        ))}
      </ul>
    </div>
  );
}