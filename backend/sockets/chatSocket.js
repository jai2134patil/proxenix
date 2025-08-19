// sockets/chatSocket.js
const ChatMessage = require("../models/ChatMessage");

module.exports = (io, socket) => {
  // Send previous messages on connection
  socket.on("requestPrevious", async () => {
    const msgs = await ChatMessage.find().sort({ createdAt: 1 });
    socket.emit("previousMessages", msgs);
  });

  // If you prefer sending automatically on connect:
  (async () => {
    const msgs = await ChatMessage.find().sort({ createdAt: 1 });
    socket.emit("previousMessages", msgs);
  })();

  socket.on("chatMessage", async (text) => {
    const saved = await ChatMessage.create({
      username: "User", // or pass from client if you add it
      message: text,
    });
    io.emit("chatMessage", saved); // broadcast the full object
  });
};
