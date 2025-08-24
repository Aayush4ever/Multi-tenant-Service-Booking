// features/bookings/bookingSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:4000/api/bookings";

export const fetchCustomerBookings = createAsyncThunk("bookings/fetchCustomer", async () => {
  const res = await axios.get(`${API_URL}/customer`, { withCredentials: true });
  return res.data;
});

export const fetchProviderBookings = createAsyncThunk("bookings/fetchProvider", async () => {
  const res = await axios.get(`${API_URL}/provider`, { withCredentials: true });
  return res.data;
});

export const createBooking = createAsyncThunk("bookings/create", async (data: any) => {
  const res = await axios.post(API_URL, data, { withCredentials: true });
  return res.data;
});

export const updateBookingStatus = createAsyncThunk("bookings/updateStatus", async ({ id, status }: any) => {
  const res = await axios.put(`${API_URL}/${id}/status`, { status }, { withCredentials: true });
  return res.data;
});

const bookingSlice = createSlice({
  name: "bookings",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchCustomerBookings.fulfilled, (state, action) => { state.items = action.payload; });
    builder.addCase(fetchProviderBookings.fulfilled, (state, action) => { state.items = action.payload; });
    builder.addCase(createBooking.fulfilled, (state, action) => { state.items.push(action.payload); });
    builder.addCase(updateBookingStatus.fulfilled, (state, action) => {
      const idx = state.items.findIndex((b) => b._id === action.payload._id);
      if (idx >= 0) state.items[idx] = action.payload;
    });
  },
});

export default bookingSlice.reducer;