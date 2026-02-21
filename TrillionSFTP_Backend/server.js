import app from "./app.js";
import http from "http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import UserMessage from "./models/UserMessage.model.js";

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// 🔐 SOCKET AUTH
io.use((socket, next) => {
  try {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error("No token"));

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.userId;
    next();
  } catch (err) {
    next(new Error("Invalid token"));
  }
});

// 💬 SOCKET EVENTS
io.on("connection", (socket) => {
  console.log("User connected:", socket.userId);

  socket.on("send_message", async (data) => {
    try {
      const { message, fileId } = data;

      const newMsg = await UserMessage.create({
        userId: socket.userId,
        message: message || "",
        fileId: fileId || null,
      });

      const payload = {
        _id: newMsg._id,
        message: newMsg.message,
        fileId: newMsg.fileId,
        fileUrl: newMsg.fileId
          ? `/files/view/${newMsg.fileId}`
          : null,
        timestamp: newMsg.createdAt,
      };

      socket.emit("receive_message", payload);
    } catch (err) {
      console.log(err);
    }
  });

  socket.on("disconnect", () => {
    console.log("Disconnected:", socket.userId);
  });
});

server.listen(3000, () => {
  console.log("Server + Socket running on 3000");
});