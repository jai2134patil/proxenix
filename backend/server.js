import express from "express";
import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import ChatMessage from "./models/ChatMessage.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", // Allow frontend
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error(err));

// Socket.IO Logic
io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  // Send previous messages to new user
  ChatMessage.find().then(messages => {
    socket.emit("previousMessages", messages);
  });

  // Handle incoming messages
  socket.on("chatMessage", async (msgText) => {
    const message = new ChatMessage({ text: msgText });
    await message.save();
    io.emit("chatMessage", message); // Send to all
  });

  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});

server.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
