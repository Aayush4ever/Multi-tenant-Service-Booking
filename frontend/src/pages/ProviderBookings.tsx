// pages/ProviderBookings.tsx
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../features/auth/useRedux";
import { fetchProviderBookings, updateBookingStatus } from "../features/bookings/bookingSlice";
import { io } from "socket.io-client";

const socket = io("http://localhost:4000");

export default function ProviderBookings() {
  const dispatch = useAppDispatch();
  const { items: bookings } = useAppSelector((state) => state.bookings);

  const providerId = "provider_id_here"; // get from auth
  useEffect(() => { socket.emit("join-room", providerId); }, [providerId]);
  useEffect(() => { dispatch(fetchProviderBookings()); }, [dispatch]);

  useEffect(() => {
    socket.on("new-booking", () => dispatch(fetchProviderBookings()));
  }, []);

  const handleUpdateStatus = (id: string, status: string) => {
    dispatch(updateBookingStatus({ id, status }));
  };

  return (
    <div>
      <h1>Booking Requests</h1>
      <ul>
        {bookings.map((b) => (
          <li key={b._id}>
            {b.service.title} - {b.status} 
            <button onClick={() => handleUpdateStatus(b._id, "approved")}>Approve</button>
            <button onClick={() => handleUpdateStatus(b._id, "rejected")}>Reject</button>
            <button onClick={() => handleUpdateStatus(b._id, "canceled")}>Cancel</button>
          </li>
        ))}
      </ul>
    </div>
  );
}