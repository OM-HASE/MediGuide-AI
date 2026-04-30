import ReactMarkdown from "react-markdown";
import MedicineCard from "./MedicineCard";

const parseMultiple = (text) => {
  const items = text.split("\n");

  return items.map((line) => {
    return {
      name: line.match(/([A-Za-z]+ \d+mg)/)?.[0],
      use: line.match(/for (.*?)[.]/i)?.[1],
      stock: line.match(/(available|out of stock)/i)?.[0],
      alternative: line.match(/alternative.*?is (.*?)[.]/i)?.[1],
      dosage: line.match(/(\d+.*?hours?)/i)?.[0],
    };
  });
};

const MessageBubble = ({ text, sender, dark }) => {
  const isUser = sender === "user";

  const parsedList = sender === "bot" ? parseMultiple(text) : [];
  const validCards = parsedList.filter((m) => m.name);

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      {isUser ? (
        <div className="bg-blue-600 text-white px-4 py-2 rounded-2xl max-w-xl">
          {text}
        </div>
      ) : validCards.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
          {validCards.map((m, i) => (
            <MedicineCard key={i} data={m} dark={dark} />
          ))}
        </div>
      ) : (
        <div
          className={`max-w-xl px-4 py-2 rounded-2xl ${
            dark
              ? "bg-gray-900 text-gray-200 border border-gray-800"
              : "bg-gray-200 text-black border border-gray-300"
          }`}
        >
          <ReactMarkdown>{text}</ReactMarkdown>
        </div>
      )}
    </div>
  );
};

export default MessageBubble;