import React, { useEffect, useState } from "react";
import { socket } from "../services/socket";

export default function ChatRoom() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);

  const roomId = "room-1"; // later dynamic

  useEffect(() => {
    socket.connect();
    socket.emit("join_room", roomId);

    socket.on("receive_message", (msg) => {
      setMessages((prev) => [...prev, msg]);
      setTyping(false);
    });

    socket.on("typing", () => {
      setTyping(true);
      setTimeout(() => setTyping(false), 2000);
    });

    return () => {
      socket.off("receive_message");
      socket.off("typing");
      socket.disconnect();
    };
  }, []);

  const sendMessage = () => {
    if (!text.trim()) return;

    const message = {
      roomId,
      sender: "me",
      text,
      time: new Date().toLocaleTimeString(),
    };

    socket.emit("send_message", message);
    setMessages((prev) => [...prev, message]);
    setText("");
  };

  const handleTyping = () => {
    socket.emit("typing", roomId);
  };

  return (
    <div style={styles.container}>
      <div style={styles.messages}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              ...styles.bubble,
              alignSelf: m.sender === "me" ? "flex-end" : "flex-start",
              background: m.sender === "me" ? "#ff5a7a" : "#fff",
              color: m.sender === "me" ? "#fff" : "#000",
            }}
          >
            {m.text}
          </div>
        ))}
        {typing && <small>Typing...</small>}
      </div>

      <div style={styles.inputBar}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyPress={handleTyping}
          placeholder="Type a message"
          style={styles.input}
        />
        <button onClick={sendMessage} style={styles.send}>➤</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "linear-gradient(180deg,#7b4397,#dc2430)",
  },
  messages: {
    flex: 1,
    padding: 16,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  bubble: {
    padding: 10,
    borderRadius: 16,
    maxWidth: "70%",
  },
  inputBar: {
    display: "flex",
    padding: 10,
    background: "#fff",
  },
  input: {
    flex: 1,
    borderRadius: 20,
    padding: 10,
    border: "1px solid #ddd",
  },
  send: {
    marginLeft: 10,
    borderRadius: "50%",
    border: "none",
    background: "#ff5a7a",
    color: "#fff",
    width: 40,
  },
};
