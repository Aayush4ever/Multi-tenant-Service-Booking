import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:4000"; // backend base URL

// --------------------- SIGNUP ---------------------
export const doSignup = createAsyncThunk(
  "auth/doSignup",
  async (data: { name: string; email: string; password: string; role: string }, { rejectWithValue }) => {
    try {
      const res = await axios.post(`${API_URL}/auth/signup`, data, {
        withCredentials: true,
      });
      return res.data.user;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Signup failed");
    }
  }
);

// --------------------- LOGIN ---------------------
export const doLogin = createAsyncThunk(
  "auth/doLogin",
  async (data: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const res = await axios.post(`${API_URL}/auth/login`, data, {
        withCredentials: true,
      });
      return res.data.user;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  }
);

// --------------------- FETCH USER ---------------------
export const fetchMe = createAsyncThunk(
  "auth/fetchMe",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API_URL}/auth/me`, {
        withCredentials: true,
      });
      return res.data.user;
    } catch (err: any) {
      return rejectWithValue("Failed to fetch user");
    }
  }
);

// --------------------- LOGOUT ---------------------
export const doLogout = createAsyncThunk(
  "auth/doLogout",
  async (_, { rejectWithValue }) => {
    try {
      await axios.post(`${API_URL}/auth/logout`, {}, { withCredentials: true });
      return null;
    } catch (err: any) {
      return rejectWithValue("Logout failed");
    }
  }
);

// --------------------- SLICE ---------------------
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null as null | { id: string; name: string; email: string; role: string },
    loading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // Signup
    builder.addCase(doSignup.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(doSignup.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
    });
    builder.addCase(doSignup.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Login
    builder.addCase(doLogin.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(doLogin.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
    });
    builder.addCase(doLogin.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Fetch Me
    builder.addCase(fetchMe.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchMe.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
    });
    builder.addCase(fetchMe.rejected, (state) => {
      state.loading = false;
      state.user = null;
    });

    // Logout
    builder.addCase(doLogout.fulfilled, (state) => {
      state.user = null;
    });
  },
});

export default authSlice.reducer;