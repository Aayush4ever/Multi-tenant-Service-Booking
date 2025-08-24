// src/features/services/serviceSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// ✅ Make sure this matches your backend
const API_URL = "http://localhost:4000/api/services";

// --------------------- FETCH SERVICES ---------------------
export const fetchServices = createAsyncThunk(
  "services/fetchServices",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(API_URL, { withCredentials: true });
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch services");
    }
  }
);

// --------------------- CREATE SERVICE ---------------------
export const createService = createAsyncThunk(
  "services/createService",
  async (data: { name: string; description: string; price: number }, { rejectWithValue }) => {
    try {
      const res = await axios.post(API_URL, data, { withCredentials: true });
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to create service");
    }
  }
);

// --------------------- DELETE SERVICE ---------------------
export const deleteService = createAsyncThunk(
  "services/deleteService",
  async (id: string, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${id}`, { withCredentials: true });
      return id;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Failed to delete service");
    }
  }
);

// --------------------- SLICE ---------------------
interface Service {
  _id: string;
  name: string;
  description: string;
  price: number;
}

interface ServiceState {
  items: Service[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: ServiceState = {
  items: [],
  status: "idle",
  error: null,
};

const serviceSlice = createSlice({
  name: "services",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Fetch
    builder.addCase(fetchServices.pending, (state) => {
      state.status = "loading";
      state.error = null;
    });
    builder.addCase(fetchServices.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.items = action.payload;
    });
    builder.addCase(fetchServices.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.payload as string;
    });

    // Create
    builder.addCase(createService.pending, (state) => {
      state.status = "loading";
      state.error = null;
    });
    builder.addCase(createService.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.items.push(action.payload);
    });
    builder.addCase(createService.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.payload as string;
    });

    // Delete
    builder.addCase(deleteService.pending, (state) => {
      state.status = "loading";
      state.error = null;
    });
    builder.addCase(deleteService.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.items = state.items.filter((item) => item._id !== action.payload);
    });
    builder.addCase(deleteService.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.payload as string;
    });
  },
});

export default serviceSlice.reducer;