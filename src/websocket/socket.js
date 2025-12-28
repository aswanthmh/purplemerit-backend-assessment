import { Server } from "socket.io";

let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: { origin: "*" },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("joinWorkspace", (workspaceId) => {
      console.log(`User ${socket.id} joined workspace ${workspaceId}`);
      socket.join(workspaceId);
      io.to(workspaceId).emit("userJoined", socket.id);
    });

    socket.on("leaveWorkspace", (workspaceId) => {
      console.log(`User ${socket.id} left workspace ${workspaceId}`);
      socket.leave(workspaceId);
      io.to(workspaceId).emit("userLeft", socket.id);
    });

    socket.on("fileChange", (data) => {
      io.to(data.workspaceId).emit("fileChange", data);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};

export const getIO = () => io;
