import { useAppDispatch, useAppSelector } from "../features/auth/useRedux";
import { useEffect, useState } from "react";
import { fetchServices, createService, deleteService } from "../features/services/serviceSlice";
import axios from "axios";
import { io } from "socket.io-client";

const socket = io("http://localhost:4000", { withCredentials: true });

interface Booking {
  _id: string;
  service: { _id: string; title: string };
  customer: { _id: string; name: string };
  status: "pending" | "approved" | "rejected" | "canceled";
  date: string;
}

export default function ProviderDashboard() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.services);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    dispatch(fetchServices());

    // Fetch existing bookings
    const fetchBookings = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/bookings/provider", { withCredentials: true });
        setBookings(res.data);
      } catch (err: any) {
        console.error(err.response?.data?.message || "Failed to fetch bookings");
      }
    };
    fetchBookings();

    // Listen for new bookings
    socket.on("new-booking", (booking: Booking) => {
      setBookings((prev) => [booking, ...prev]);
      alert("New booking request received!");
    });

    return () => {
      socket.off("new-booking");
    };
  }, [dispatch]);

  const handleCreateService = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(createService({ title, description, price: Number(price) }));
    setTitle("");
    setDescription("");
    setPrice("");
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      dispatch(deleteService(id));
    }
  };

  const updateBookingStatus = async (id: string, status: string) => {
    try {
      const res = await axios.put(
        `http://localhost:4000/api/bookings/${id}/status`, // ✅ updated endpoint
        { status },
        { withCredentials: true }
      );
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? res.data : b))
      );
      alert(`Booking ${status}`);
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to update booking");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Provider Dashboard</h1>

      {/* Create Service Form */}
      <form onSubmit={handleCreateService} className="mb-6 space-y-3">
        <input
          type="text"
          placeholder="Service Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <textarea
          placeholder="Service Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Service
        </button>
      </form>

      {/* Services List */}
      {status === "loading" && <p>Loading services...</p>}
      {status === "failed" && <p className="text-red-600">{error}</p>}

      <ul className="space-y-3">
        {items.map((service) => (
          <li key={service._id} className="border p-3 rounded flex justify-between items-center">
            <div>
              <h2 className="font-semibold">{service.title}</h2>
              <p>{service.description}</p>
              <p className="font-bold">₹{service.price}</p>
            </div>
            <button
              onClick={() => handleDelete(service._id)}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {/* Booking Requests */}
      {bookings.length > 0 && (
        <div className="mt-6">
          <h2 className="font-semibold mb-2">Booking Requests:</h2>
          <ul className="space-y-2">
            {bookings.map((b) => (
              <li key={b._id} className="border p-2 rounded flex justify-between items-center">
                <div>
                  Service: {b.service.title} | Customer: {b.customer.name} | Status: {b.status} | Date:{" "}
                  {new Date(b.date).toLocaleString()}
                </div>
                <div className="space-x-2">
                  {b.status === "pending" && (
                    <>
                      <button
                        onClick={() => updateBookingStatus(b._id, "approved")}
                        className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => updateBookingStatus(b._id, "rejected")}
                        className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {b.status !== "pending" && (
                    <button
                      onClick={() => updateBookingStatus(b._id, "canceled")}
                      className="bg-yellow-600 text-white px-2 py-1 rounded hover:bg-yellow-700"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}