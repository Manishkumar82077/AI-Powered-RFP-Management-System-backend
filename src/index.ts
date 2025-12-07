import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./db/mongoDb";

// Load .env
dotenv.config();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Connect DB
connectDB();

// --------------------------
// IMPORT ALL ROUTES
// --------------------------
import userRoutes from "./routes";


// --------------------------
// USE ROUTES
// --------------------------
app.use("/api", userRoutes);                // → /api/users/login, /api/users/signup
 
// --------------------------
// HEALTH CHECK
// --------------------------
app.get("/", (req, res) => {
  res.send("API is running...");
});

// START SERVER
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`🚀 Server running on ${PORT}`));
