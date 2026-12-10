import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import errorHandler from "./middleware/errorHandler.js";
import { uploadsDirectory } from "./middleware/upload.js";
import studentRouter from "./route/studentRouter.js";
import aiRouter from "./route/aiRouter.js";

const app = express();

// Trust proxy (needed for Render deployment and cookies)
app.set("trust proxy", 1);

// Frontend URL for CORS (Vercel in production, localhost in dev)
const clientUrl = (process.env.CLIENT_URL || "http://localhost:5173").replace(/\/+$/, "");

export const corsOptions = {
  origin: clientUrl,
  credentials: true
};

// Middlewares
app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

// Static files & API routes
app.use("/uploads", express.static(uploadsDirectory));
app.use("/api/students", studentRouter);
app.use("/api/ai", aiRouter);

// Simple health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is running"
  });
});

// Error handler (must be last)
app.use(errorHandler);

export default app;
