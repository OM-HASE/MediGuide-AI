import { useState } from "react";

const InputBar = ({ onSend, disabled, dark }) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
    <div className={`flex items-center gap-2 border rounded-2xl px-3 py-2 ${
      dark ? "bg-gray-900 border-gray-800 text-white" : "bg-white border-gray-300"
    }`}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="flex-1 bg-transparent outline-none"
        placeholder="Ask about medicines..."
      />

      <button onClick={handleSend} className="bg-blue-600 text-white px-4 py-1 rounded-xl">
        Send
      </button>
    </div>
  );
};

export default InputBar;