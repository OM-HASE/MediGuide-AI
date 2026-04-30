const suggestions = [
  "Paracetamol 500mg available?",
  "Medicine for fever",
  "Alternative for Ibuprofen",
  "Cold and cough medicine",
];

const SuggestionChips = ({ onSend }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {suggestions.map((s, i) => (
        <button
          key={i}
          onClick={() => onSend(s)}
          className="px-3 py-1 text-sm rounded-full border border-gray-400 hover:bg-gray-200 transition"
        >
          {s}
        </button>
      ))}
    </div>
  );
};

export default SuggestionChips;