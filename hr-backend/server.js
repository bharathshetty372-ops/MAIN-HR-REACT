import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./src/routes/auth.js";

dotenv.config();

const app = express();

// CORS (allow your Vite dev server)
app.use(cors({
  origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// JSON body parser
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Health check (optional)
app.get("/health", (_req, res) => res.json({ ok: true }));

// Mongo connect + start server
const PORT = process.env.PORT || 4000;

try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("✅ MongoDB connected");
  app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
} catch (err) {
  console.error("MongoDB connection error:", err);
  process.exit(1);
}
