import Message from "./Message";
import { useState, useEffect } from "react";
import API_URL from "../config";

function ChatWindow({ chatId }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Load conversation messages
  useEffect(() => {
    if (!chatId) return;

    const getMessages = async () => {
      try {
        console.log("Loading conversation:", chatId);

        const res = await fetch(
          `${API_URL}/conversation/${chatId}`
        );

        const data = await res.json();

        console.log("Conversation Data:", data);

        if (data.success) {
          const formattedMessages = data.conversation.messages.map((msg) => ({
            text: msg.text,
            sender: msg.role === "assistant" ? "AI" : "user",
          }));

          setMessages(formattedMessages);
        }
      } catch (err) {
        console.error(err);
      }
    };

    getMessages();
  }, [chatId]);

  const sendMessage = async () => {
    console.log("========== SEND ==========");
    console.log("Chat ID:", chatId);
    console.log("Input:", input);

    if (!chatId) {
      alert("No Chat Selected");
      return;
    }

    if (input.trim() === "") {
      alert("Please enter a message");
      return;
    }

    const userMessage = {
      text: input,
      sender: "user",
    };

    // Show user message instantly
    setMessages((prev) => [...prev, userMessage]);

    const currentInput = input;

    setInput("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/home`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chatId,
          message: currentInput,
        }),
      });

      console.log("Status:", response.status);

      const data = await response.json();

      console.log("Response:", data);

      if (data.success) {
        setMessages((prev) => [
          ...prev,
          {
            text: data.reply,
            sender: "AI",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            text: data.error || "Something went wrong",
            sender: "AI",
          },
        ]);
      }
    } catch (err) {
      console.error(err);

      setMessages((prev) => [
        ...prev,
        {
          text: "Server Error",
          sender: "AI",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col px-8 py-8">
      <div className="mb-6 rounded-[40px] bg-white p-6 shadow-lg">
        <h2 className="text-3xl font-bold">Start your conversation</h2>

        <p className="text-sm text-gray-500 mt-2">
          Current Chat Id : {chatId || "NULL"}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto bg-white rounded-3xl p-6 shadow-lg">
        {messages.map((msg, index) => (
          <Message
            key={index}
            text={msg.text}
            sender={msg.sender}
          />
        ))}

        {loading && (
          <p className="text-gray-500 italic">AI is typing...</p>
        )}
      </div>

      <div className="mt-6 flex gap-3">
        <input
          type="text"
          value={input}
          placeholder="Type your message..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
          disabled={loading}
          className="flex-1 border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-xl disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}

export default ChatWindow;