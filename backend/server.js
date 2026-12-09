
import "dotenv/config";
import app from "./app.js";
import { createServer } from "node:http";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import connectDB from "./config/db.js";
import { Server } from "socket.io";
import socketAuth from "./middleware/socketAuth.js"

const PORT = process.env.PORT || 5000;

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin:process.env.CLIENT_URL ,
        credentials: true
    }
});

io.use(socketAuth);

io.on("connection", (socket) => {

    console.log("user connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("user disconnected:", socket.id);
    });

});

const startServer = async () => {
    try {
        await connectDB();

        // Start the same HTTP server used by Socket.IO
        server.listen(PORT,"0.0.0.0",() => {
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