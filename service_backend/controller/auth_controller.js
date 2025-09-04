import mongoose from "mongoose";
import jwt from "jsonwebtoken";

import Client from "../models/clients.js";

// signup controller
export const register = async (req, res) => {
  try {
    console.log(req.body);
    const { firstName, lastName, email, password, company } = req.body;

    // Basic validation
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Check if user already exists
    const existingClient = await Client.findOne({ email });
    if (existingClient) {
      return res.status(409).json({ message: "Email already registered." });
    }

    // Create new client
    const newClient = new Client({
      firstName,
      lastName,
      email,
      password, // In production, hash the password before saving!
      company,
    });

    await newClient.save();

    return res
      .status(201)
      .json({ message: "Registration successful.", client: newClient });
  } catch (error) {
    return res.status(500).json({
      message: "Server error during registration.",
      error: error.message,
    });
  }
};

// login controller
export const login = async (req, res) => {
  try {
    console.log(req.body);
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }
    const client = await Client.findOne({ email });
    if (!client) {
      return res.status(401).json({ message: "Invalid email or password." });
    }
    const isPasswordValid = password === client.password;
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    // ✅ Generate JWT token
    const token = jwt.sign(
      { id: client._id, email: client.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" } // 1 day
    );

    // ✅ Store token in HttpOnly cookie
    res.cookie("token", token, {
      httpOnly: true, // prevents JS access
      secure: process.env.NODE_ENV === "production", // true in prod (https)
      sameSite: "strict", // CSRF protection
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    return res.status(200).json({
      message: "Login successful",
      user: { id: client._id, email: client.email },
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error during login.", error: error.message });
  }
};


// logout controller
export const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    return res.status(500).json({ message: "Server error during logout.", error: error.message });
  }
};

