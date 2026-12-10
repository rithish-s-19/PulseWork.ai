import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import errorHandler from "./middleware/errorHandler.js";
import { uploadsDirectory } from "./middleware/upload.js";
import studentRouter from "./route/studentRouter.js";
import aiRouter from "./route/aiRouter.js";

const app = express();

// Trust proxy (needed for Render / reverse proxy and cookies)
app.set("trust proxy", 1);

// Frontend URL(s) for CORS (supports comma-separated URLs)
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);

export const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin.replace(/\/+$/, ""))) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true
};

// Middlewares
app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

// Static files & API routes
app.use("/uploads", express.static(uploadsDirectory));
app.use("/api/students", studentRouter);
app.use("/api/ai", aiRouter);

// Health check route
app.get("/health", (req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    success: dbReady,
    message: dbReady ? "Backend is running" : "Database disconnected",
    database: dbReady ? "connected" : "disconnected"
  });
});

// Error handler (must be last)
app.use(errorHandler);

export default app;
