import { useState } from "react";
import "./index.css";

import { sendMessage } from "./services/api";

import Navbar from "./components/Navbar";
import ChatBox from "./components/ChatBox";
import ChatInput from "./components/ChatInput";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim() || loading) return;

    const currentMessage = message;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: currentMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await sendMessage(currentMessage);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: response.data.response,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text:
            error.message ||
            "Unable to connect to AI server.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Navbar />

      <main className="chat-container">
        <ChatBox
          messages={messages}
          loading={loading}
        />

        <ChatInput
          message={message}
          setMessage={setMessage}
          handleSend={handleSend}
          loading={loading}
        />
      </main>
    </div>
  );
}

export default App;