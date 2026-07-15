import { Bot } from "lucide-react";

function Navbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 shadow-sm flex items-center px-6">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-xl">
          <Bot className="text-white" size={22} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-gray-800">
            AI Chatbot
          </h1>

          <p className="text-xs text-gray-500">
            Powered by Gemini 2.5 Flash
          </p>
        </div>
      </div>
    </header>
  );
}

export default Navbar;