import path from "path";
import dotenv from "dotenv";

// 🔥 FORCE .env path (THIS FIXES EVERYTHING)
dotenv.config({
  path: path.resolve("backend/.env"),
});

import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import { connectDB } from "./lib/db.js";
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import { app, server } from "./lib/socket.js";

const PORT = process.env.PORT || 5000;

// -------- MIDDLEWARES --------
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

// -------- ROUTES --------
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

// -------- START SERVER --------
server.listen(PORT, () => {
  console.log("server is running on PORT:" + PORT);
  connectDB();
});
