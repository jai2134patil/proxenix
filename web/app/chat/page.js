"use client";

import { useState, useEffect } from "react";
import { io } from "socket.io-client";

export default function ChatPage() {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const newSocket = io("http://localhost:4000");
    setSocket(newSocket);

    newSocket.on("previousMessages", (msgs) => {
      setMessages(msgs);
    });

    newSocket.on("chatMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => newSocket.close();
  }, []);

  const sendMessage = () => {
    if (input.trim()) {
      socket.emit("chatMessage", input);
      setInput("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>💬 Real-Time Chat</h1>

      <div style={{
        border: "1px solid #ccc",
        height: "300px",
        overflowY: "auto",
        marginBottom: "10px",
        padding: "5px"
      }}>
        {messages.map((msg) => (
          <p key={msg._id}>
            <strong>{new Date(msg.timestamp).toLocaleTimeString()}:</strong> {msg.text}
          </p>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ padding: "5px", width: "70%" }}
        placeholder="Type a message..."
      />
      <button onClick={sendMessage} style={{ padding: "5px" }}>Send</button>
    </div>
  );
}
