import mongoose from "mongoose";

export const connectDB = async () => {
    // Please replace the string below with your actual MongoDB connection string (e.g., mongodb+srv://...)
    await mongoose.connect('mongodb://localhost:27017/food-delivery').then(() => console.log("DB Connected"))
}