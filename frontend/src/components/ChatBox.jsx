import { useRef, useEffect, useState } from "react";
import MessageBubble from "./MessageBubble";
import InputBar from "./InputBar";
import { sendQuery } from "../services/api";
import SuggestionChips from "./SuggestionChips";

const ChatBox = ({ dark, chats, setChats, activeChat }) => {
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  const messages = chats[activeChat]?.messages || [];

  const handleSend = async (text) => {
    if (!text.trim()) return;

    const updatedChats = [...chats];

    // 🧠 AUTO TITLE (first message only)
    if (updatedChats[activeChat].messages.length === 0) {
      updatedChats[activeChat].title =
        text.length > 30 ? text.slice(0, 30) + "..." : text;
    }

    // Add user message
    updatedChats[activeChat].messages.push({
      sender: "user",
      text,
    });

    setChats([...updatedChats]);
    setLoading(true);

    try {
      const res = await sendQuery(text);

      updatedChats[activeChat].messages.push({
        sender: "bot",
        text: res,
      });

      setChats([...updatedChats]);
    } catch {
      updatedChats[activeChat].messages.push({
        sender: "bot",
        text: "Error occurred",
      });

      setChats([...updatedChats]);
    }

    setLoading(false);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className={`flex flex-col flex-1 ${dark ? "bg-gray-950" : "bg-white"}`}>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-3xl mx-auto space-y-4">

          {messages.length === 0 && (
            <div className="text-center mt-10">
              <p className="text-gray-500 mb-4">
                Start a conversation
              </p>
              <SuggestionChips onSend={handleSend} />
            </div>
          )}

          {messages.map((m, i) => (
            <MessageBubble key={i} {...m} dark={dark} />
          ))}

          {loading && (
            <div className="text-sm text-gray-400">
              Thinking...
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input */}
      <div
        className={`border-t p-4 ${
          dark
            ? "border-gray-800 bg-gray-950"
            : "border-gray-300 bg-white"
        }`}
      >
        <InputBar onSend={handleSend} disabled={loading} dark={dark} />
      </div>
    </div>
  );
};

export default ChatBox;