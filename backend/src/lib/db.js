import mongoose from "mongoose";
import { ENV } from "./env.js";
const { MONGO_URI } = ENV;
export const connectDB = async () => {
  if (!MONGO_URI) {
    console.error("MONGO_URI is not defined in environment variables");
    throw new Error("MONGO_URI is not defined");
  }
  try {
    const conn = await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected successfully", conn.connection.host);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
    // process.exit(1);
  }
};
