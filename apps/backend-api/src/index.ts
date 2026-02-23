import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors({ origin: "http://localhost:3000" })); // Only allow the Host Shell to make requests
app.use(express.json()); // Parse JSON bodies

// REST Routes
app.use("/api/auth", authRoutes);

// Health check endpoint for CI/CD or Load Balancers
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", service: "Backend API" });
});

// Database Connection
mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`🚀 API Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Database connection error:", err);
    // Still start server even if DB fails for POC demonstration purposes
    app.listen(PORT, () =>
      console.log(`🚀 API Server running (No DB) on port ${PORT}`),
    );
  });
