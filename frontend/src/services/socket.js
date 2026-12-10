import { io } from "socket.io-client";

const SOCKET_URL = (
  import.meta.env.VITE_SOCKET_URL ||
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000"
).replace(/\/+$/, "");

const socket = io(SOCKET_URL, {
  withCredentials: true,
  autoConnect: false,
  reconnectionAttempts: 3,
});

export default socket;