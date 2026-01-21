import mongoose from "mongoose";
export const connectDB = async () => {
  const { MONGO_URI } = process.env;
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
