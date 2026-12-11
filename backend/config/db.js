import dns from "node:dns";
import mongoose from "mongoose";

// Use reliable public DNS for mongodb+srv:// SRV lookups on Windows/restricted networks
dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function connectDB(){
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");
    } catch (error) {
        throw new Error(`Error connecting to MongoDB: ${error.message}`, { cause: error });
    }
}

export default connectDB;