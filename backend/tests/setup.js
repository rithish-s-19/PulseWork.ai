import "dotenv/config";
import mongoose from "mongoose";
import Student from "../model/Student.js";
import User from "../model/User.js";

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
