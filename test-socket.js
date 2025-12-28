import { io } from "socket.io-client";

const socket = io("http://localhost:3000", { transports: ["websocket", "polling"] });

socket.on("connect", () => {
  console.log("✅ Connected with id:", socket.id);

  socket.emit("joinWorkspace", { workspaceId: 1, user: "dev@purple.com" });
});

socket.on("userJoined", (user) => {
  console.log("🟢 User joined:", user);
});

socket.on("fileChanged", (data) => {
  console.log("🟢 File changed:", data);
});

socket.on("disconnect", () => {
  console.log("❌ Disconnected");
});

socket.on("connect_error", (err) => {
  console.log("❌ Connection error:", err.message);
});

