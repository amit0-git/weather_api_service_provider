// import required modules
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import initDb from "./dbconfig/dbConfig.js";

// routes
import authRoutes from "./routes/auth.js";

const app=express();

const PORT=process.env.PORT || 5000;

// Middleware setup - ORDER MATTERS!
app.use(cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    credentials: true, // Allow cookies to be sent
}));
app.use(express.json()); // This must come before routes that need req.body
app.use(express.urlencoded({ extended: true })); // Also add this for form data
app.use(cookieParser()); // This must come before routes that need req.body

// sample api
app.get("/",(req,res)=>{
    res.json({message:"Server is running"});
});

// auth routes - This comes AFTER middleware setup
app.use("/api/auth", authRoutes);

app.listen(PORT,()=>{
    initDb();
    console.log(`Server is running on port ${PORT}`);
});