import { useState } from "react";

function ChatBox() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (!message.trim()) return;

    setMessages([...messages, message]);
    setMessage("");
  };

  return (
    <div style={styles.chat}>
      <h4>Room Chat</h4>

      <div style={styles.messages}>
        {messages.map((msg, index) => (
          <p key={index}>{msg}</p>
        ))}
      </div>

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

const styles = {
  chat: {
    border: "1px solid #ccc",
    padding: "10px",
    marginTop: "20px"
  },
  messages: {
    minHeight: "100px",
    marginBottom: "10px"
  }
};

export default ChatBox;