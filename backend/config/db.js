import mongoose from "mongoose";

async function connectDB(){
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");
    } catch (error) {
        throw new Error(`Error connecting to MongoDB: ${error.message}`, { cause: error });
    }
}

export default connectDB;