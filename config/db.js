import mongoose from "mongoose";

// Read Mongo URI from environment variables
const MONGO_URI = process.env.MONGO_URI;
export const connectDB = async () => {
  if (!MONGO_URI) {
    console.error("Error: MONGO_URI is not defined in environment variables");
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
};
