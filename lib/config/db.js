import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        if (mongoose.connection.readyState === 1) {
            return;
        }

        if (mongoose.connection.readyState === 2) {
            await mongoose.connection.asPromise();
            return;
        }

        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is missing from .env.local");
        }

        await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 10000,
        });

        console.log("MongoDB connected successfully");

    } catch (error) {
        console.error("MongoDB connection error:", error);
        throw error;
    }
};