import "dotenv/config";
import app, { corsOptions } from "./app.js";
import { createServer } from "node:http";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import ensureAdminUser from "./config/seedAdmin.js";
import { Server } from "socket.io";
import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT || 5000;

const requiredEnv = ["MONGO_URI", "JWT_SECRET"];
for (const key of requiredEnv) {
    if (!process.env[key]) {
        console.error(`Missing required environment variable: ${key}`);
        process.exit(1);
    }
}

const server = createServer(app);

const io = new Server(server, {
    cors: corsOptions
});

io.use(socketAuth);

io.on("connection", (socket) => {
    console.log("user connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("user disconnected:", socket.id);
    });
});

const shutdown = async (signal) => {
    console.log(`Received ${signal}. Shutting down gracefully...`);
    server.close(async () => {
        await mongoose.disconnect();
        process.exit(0);
    });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

const startServer = async () => {
    try {
        await connectDB();
        await ensureAdminUser();

        server.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });

        server.on("error", (error) => {
            console.error("Server error:", error.message);
            process.exit(1);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

const isMainModule = process.argv[1] &&
    resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMainModule) {
    startServer();
}

export { startServer };
export default app;
