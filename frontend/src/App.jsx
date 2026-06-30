import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

function App() {
  const [chatId, setChatId] = useState(null);
  const [conversations, setConversations] = useState([]);

  const createNewChat = async () => {
    try {
      const response = await fetch("http://localhost:5000/conversation", {
        method: "POST",
      });

      const data = await response.json();

      if (data.success) {
        setChatId(data.conversation._id);
        setConversations((prev) => [data.conversation, ...prev]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getConversations = async () => {
    try {
      const response = await fetch("http://localhost:5000/conversation");
      const data = await response.json();

      if (data.success) {
        setConversations(data.conversations);

        if (data.conversations.length > 0) {
          setChatId(data.conversations[0]._id);
        } else {
          await createNewChat();
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getConversations();
  }, []);

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-100">

      {/* Background Effect */}
      <div className="fixed top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-300/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400/20 blur-3xl rounded-full"></div>
      </div>

      <Sidebar
        conversations={conversations}
        createNewChat={createNewChat}
        setChatId={setChatId}
        setConversations={setConversations}
      />

      <div className="flex-1 flex flex-col p-8">

        {/* Header */}
        <div className="mb-6 rounded-3xl bg-white shadow-lg border border-blue-100 p-6">

          <h1 className="text-4xl font-bold text-slate-800">
             AI  Assistant
          </h1>

          <p className="text-gray-500 mt-2">
            Intelligent  Chatbot powered by Gemini AI
          </p>

        </div>

        <ChatWindow chatId={chatId} />

      </div>
    </div>
  );
}

export default App;