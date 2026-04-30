import { useEffect, useState } from "react";
import ChatBox from "../components/ChatBox";
import Sidebar from "../components/Sidebar";
import Analytics from "../components/Analytics";
import ThemeToggle from "../components/ThemeToggle";
import { getMedicineAnalytics } from "../services/api";
import InventoryPanel from "../components/InventoryPanel";

const Home = () => {
  const [dark, setDark] = useState(true);

  // Chat State
  const [chats, setChats] = useState([
    { title: "New Chat", messages: [] },
  ]);
  const [activeChat, setActiveChat] = useState(0);

  // Analytics Data
  const [analyticsData, setAnalyticsData] = useState([]);

  // ✅ FIXED: fetchData defined globally
  const fetchData = async () => {
    try {
      const data = await getMedicineAnalytics();
      setAnalyticsData(data);
    } catch (err) {
      console.error("Error fetching analytics:", err);
    }
  };

  // Initial load
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div
      className={`h-screen flex ${
        dark ? "bg-gray-950 text-white" : "bg-gray-100 text-black"
      }`}
    >
      {/* Sidebar */}
      <Sidebar
        chats={chats}
        activeChat={activeChat}
        setActiveChat={setActiveChat}
        setChats={setChats}
        dark={dark}
      />

      {/* Main */}
      <div className="flex-1 flex flex-col">
        
        {/* Top Bar */}
        <div
          className={`h-14 flex justify-between items-center px-6 border-b ${
            dark
              ? "border-gray-800 bg-gray-950"
              : "border-gray-300 bg-white"
          }`}
        >
          <h1 className="text-sm font-medium">💊 MediGuide AI</h1>
          <ThemeToggle dark={dark} setDark={setDark} />
        </div>

        {/* Content */}
        <div className="flex flex-1 overflow-hidden">

          {/* Chat */}
          <ChatBox
            dark={dark}
            chats={chats}
            setChats={setChats}
            activeChat={activeChat}
          />

          {/* Right Panel */}
          <div
            className={`w-80 p-4 border-l flex flex-col gap-4 overflow-y-auto ${
              dark ? "border-gray-800" : "border-gray-300"
            }`}
          >
            {/* ✅ PASS DATA + FETCH */}
            <InventoryPanel
              refreshData={fetchData}
              data={analyticsData}
              dark={dark}
            />

            <Analytics data={analyticsData} dark={dark} />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;