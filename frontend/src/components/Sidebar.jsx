const Sidebar = ({
  chats,
  activeChat,
  setActiveChat,
  setChats,
  dark,
}) => {
  const handleNewChat = () => {
    const newChat = {
      title: "New Chat",
      messages: [],
    };

    setChats([newChat, ...chats]);
    setActiveChat(0);
  };

  const handleDeleteChat = (index) => {
    const updatedChats = chats.filter((_, i) => i !== index);

    setChats(updatedChats);

    // Adjust active chat safely
    if (updatedChats.length === 0) {
      setActiveChat(null);
    } else if (index === activeChat) {
      setActiveChat(0);
    } else if (index < activeChat) {
      setActiveChat(activeChat - 1);
    }
  };

  return (
    <div
      className={`w-72 flex flex-col border-r ${
        dark
          ? "bg-gray-950 border-gray-800 text-white"
          : "bg-white border-gray-300 text-black"
      }`}
    >
      {/* Header */}
      <div className="p-5 border-b border-gray-700">
        <h2 className="text-xl font-semibold">💊 MediGuide AI</h2>

        <button
          onClick={handleNewChat}
          className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl transition"
        >
          + New Chat
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {chats.map((chat, index) => (
          <div
            key={index}
            className={`group flex items-center justify-between p-3 rounded-xl cursor-pointer transition ${
              activeChat === index
                ? dark
                  ? "bg-gray-800"
                  : "bg-gray-200"
                : dark
                ? "hover:bg-gray-800"
                : "hover:bg-gray-100"
            }`}
          >
            {/* Chat Title */}
            <span
              onClick={() => setActiveChat(index)}
              className="text-sm truncate"
            >
              {chat.title || "Untitled Chat"}
            </span>

            {/* Delete Button (only on hover) */}
            <button
              onClick={() => handleDeleteChat(index)}
              className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 text-xs ml-2 transition"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 text-xs text-gray-500 text-center">
        MediGuide AI • v1.0
      </div>
    </div>
  );
};

export default Sidebar;