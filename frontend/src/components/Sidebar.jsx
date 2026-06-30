import { useState } from "react";
import { FiEdit2, FiTrash2, FiPlus, FiMessageSquare } from "react-icons/fi";

function Sidebar({
  createNewChat,
  conversations,
  setChatId,
  setConversations,
}) {
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  const renameChat = async (id, newTitle) => {
    if (!newTitle.trim()) return;

    try {
      const res = await fetch(`http://localhost:5000/chat/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: newTitle,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setConversations((prev) =>
          prev.map((chat) =>
            chat._id === id ? data.conversation : chat
          )
        );
      }
    } catch (err) {
      console.log(err);
    }
  };

  const deleteChat = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/chat/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success) {
        setConversations((prev) =>
          prev.filter((chat) => chat._id !== id)
        );

        setChatId(null);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="w-80 h-screen bg-slate-900 text-white flex flex-col shadow-2xl">

      {/* Logo */}
      <div className="p-8 border-b border-slate-700">

        <div className="flex items-center gap-4">

          <div className="h-14 w-14 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 flex items-center justify-center text-2xl shadow-lg">
            
          </div>

          <div>

            <h1 className="text-xl font-bold">
              AI 
            </h1>

            <p className="text-xs text-slate-400">
               Assistant
            </p>

          </div>

        </div>

      </div>

      {/* New Chat Button */}

      <div className="p-5">

        <button
          onClick={createNewChat}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 font-semibold transition hover:scale-105 hover:shadow-lg"
        >
          <FiPlus />
          New Consultation
        </button>

      </div>

      {/* Conversation Heading */}

      <div className="px-5 pb-3">

        <h2 className="text-sm uppercase tracking-widest text-slate-400">
          Recent Conversations
        </h2>

      </div>

      {/* Conversation List */}

      <div className="flex-1 overflow-y-auto px-4 space-y-3">

        {conversations.map((conversation) => (

          <div
            key={conversation._id}
            onClick={() => setChatId(conversation._id)}
            className="group rounded-xl bg-slate-800 hover:bg-slate-700 transition cursor-pointer p-4 border border-slate-700"
          >

            {editingId === conversation._id ? (

              <input
                value={editingTitle}
                onChange={(e) =>
                  setEditingTitle(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    renameChat(
                      conversation._id,
                      editingTitle
                    );
                    setEditingId(null);
                  }
                }}
                onBlur={() => {
                  renameChat(
                    conversation._id,
                    editingTitle
                  );
                  setEditingId(null);
                }}
                autoFocus
                className="w-full bg-slate-900 rounded-lg p-2 outline-none"
              />

            ) : (

              <div className="flex justify-between items-center">

                <div className="flex items-center gap-3">

                  <FiMessageSquare className="text-cyan-400" />

                  <span className="text-sm truncate">
                    {conversation.title}
                  </span>

                </div>

                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingId(conversation._id);
                      setEditingTitle(conversation.title);
                    }}
                  >
                    <FiEdit2 />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteChat(conversation._id);
                    }}
                    className="text-red-400"
                  >
                    <FiTrash2 />
                  </button>

                </div>

              </div>

            )}

          </div>

        ))}

      </div>

      {/* Footer */}

      <div className="border-t border-slate-700 p-5">

        <div className="rounded-xl bg-slate-800 p-4">

          <p className="text-sm font-semibold">
            AI  Assistant
          </p>

          <p className="text-xs text-slate-400 mt-1">
            Powered by Gemini AI
          </p>

        </div>

      </div>

    </div>
  );
}

export default Sidebar;