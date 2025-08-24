import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

import { env } from "./config/env.js";
import authRoutes from "./routes/auth.routes.js";
import serviceRoutes from "./routes/service.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import { errorHandler } from "./middlewares/error.js";

const app = express();
const httpServer = createServer(app);

// -------------------- SOCKET.IO --------------------
export const io = new Server(httpServer, {
  cors: { origin: env.CLIENT_ORIGIN, credentials: true },
});

io.on("connection", (socket) => {
  console.log("New socket connected:", socket.id);

  socket.on("join-room", (userId: string) => {
    socket.join(userId);
    console.log(`Socket ${socket.id} joined room: ${userId}`);
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

// -------------------- MIDDLEWARES --------------------
app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());

// health check
app.get("/health", (_req, res) => res.json({ status: "ok" }));

// -------------------- ROUTES --------------------
app.use("/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/bookings", bookingRoutes);

app.use(errorHandler);

// -------------------- DATABASE & SERVER --------------------
async function start() {
  try {
    await mongoose.connect(env.MONGODB_URI);
    console.log("Connected to MongoDB");

    httpServer.listen(env.PORT, () => {
      console.log(`API running on http://localhost:${env.PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server", err);
  }
}

start();