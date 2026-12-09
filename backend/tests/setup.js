import mongoose from "mongoose";

export const connectTestDB = async () => {
    await mongoose.connect(
       "mongodb://localhost:27017/studentDB"
    )
};

export const clearTestDB = async () => {
    await mongoose.connection.dropDatabase();
};

export const closeTestDB = async () => {
    await mongoose.disconnect();
};

console.log("connected")