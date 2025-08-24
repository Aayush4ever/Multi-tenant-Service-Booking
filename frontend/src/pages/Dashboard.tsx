import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../features/auth/useRedux";
import { fetchServices } from "../features/services/serviceSlice";
import axios from "axios";
import { io } from "socket.io-client";

const socket = io("http://localhost:4000", { withCredentials: true });

interface Booking {
  _id: string;
  service: { _id: string; title: string };
  provider: { _id: string; name: string };
  status: "pending" | "approved" | "rejected" | "canceled";
  date: string;
}

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.services);

  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    dispatch(fetchServices());

    const fetchBookings = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/bookings/customer", { withCredentials: true });
        setBookings(res.data);
      } catch (err: any) {
        console.error(err.response?.data?.message || "Failed to fetch bookings");
      }
    };
    fetchBookings();

    socket.on("booking-updated", (booking: Booking) => {
      setBookings((prev) => prev.map((b) => (b._id === booking._id ? booking : b)));
    });

    return () => socket.off("booking-updated");
  }, [dispatch]);

  const handleBooking = async (serviceId: string, providerId: string) => {
    const date = new Date().toISOString();
    try {
      const res = await axios.post(
        "http://localhost:4000/api/bookings",
        { service: serviceId, provider: providerId, date },
        { withCredentials: true }
      );
      setBookings([res.data, ...bookings]);
    } catch (err: any) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  const getStatusBadge = (status: Booking["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "approved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "canceled":
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-blue-700">Available Services</h1>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {status === "loading" && <p>Loading services...</p>}
        {status === "failed" && <p className="text-red-600">{error}</p>}

        {items.map((service) => (
          <div key={service._id} className="border rounded-lg shadow hover:shadow-lg p-5 flex flex-col justify-between bg-white">
            <div>
              <h2 className="text-xl font-semibold mb-2">{service.title}</h2>
              <p className="text-gray-600 mb-2">{service.description}</p>
              <p className="font-bold text-blue-600 mb-2">₹{service.price}</p>
            </div>
            <button
              onClick={() => handleBooking(service._id, service.provider._id)}
              className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
            >
              Book Now
            </button>
          </div>
        ))}
      </div>

      {/* Bookings */}
      {bookings.length > 0 && (
        <div className="mt-10">
          <h2 className="text-2xl font-semibold text-blue-700 mb-4">Your Bookings</h2>
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b._id} className="border p-4 rounded-lg shadow flex justify-between items-center bg-white">
                <div>
                  <p className="font-semibold">{b.service.title}</p>
                  <p className="text-gray-600">Provider: {b.provider.name}</p>
                  <p className="text-gray-500 text-sm">{new Date(b.date).toLocaleString()}</p>
                </div>
                <span className={`px-3 py-1 rounded-full font-semibold ${getStatusBadge(b.status)}`}>
                  {b.status.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}