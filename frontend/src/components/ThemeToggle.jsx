const ThemeToggle = ({ dark, setDark }) => {
  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-4 py-2 rounded-xl text-sm font-medium transition
      bg-gray-200 text-black hover:bg-gray-300
      dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
    >
      {dark ? "Light Mode" : "Dark Mode"}
    </button>
  );
};

export default ThemeToggle;