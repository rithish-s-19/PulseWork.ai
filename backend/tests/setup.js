import "dotenv/config";
import dns from "node:dns";
import mongoose from "mongoose";
import Student from "../model/Student.js";
import User from "../model/User.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

export const connectTestDB = async () => {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "studentDB_test" });
};

export const clearTestDB = async () => {
    await Student.deleteMany({});
    await User.deleteMany({});
};

export const closeTestDB = async () => {
    await mongoose.disconnect();
};
