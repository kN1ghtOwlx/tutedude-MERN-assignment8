import mongoose from "mongoose";

export const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database Connection Successfull!!")
    } catch (error) {
        console.error("Error connecting to DB: ", error);
        process.exit(1);
    }
}