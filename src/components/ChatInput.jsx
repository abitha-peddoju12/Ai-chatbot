import { Send } from "lucide-react";

function ChatInput({
  message,
  setMessage,
  handleSend,
  loading,
}) {
  return (
    <div className="border-t border-gray-200 bg-white p-5">
      <div className="max-w-4xl mx-auto flex gap-3">

        <input
          type="text"
          placeholder={
            loading
              ? "AI is thinking..."
              : "Ask anything..."
          }
          value={message}
          disabled={loading}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          className="
            flex-1
            rounded-xl
            border
            border-gray-300
            px-5
            py-3
            outline-none
            focus:ring-2
            focus:ring-blue-500
            focus:border-blue-500
            disabled:bg-gray-100
          "
        />

        <button
          onClick={handleSend}
          disabled={loading || !message.trim()}
          className="
            flex
            items-center
            gap-2
            rounded-xl
            bg-blue-600
            px-6
            py-3
            font-semibold
            text-white
            transition
            hover:bg-blue-700
            disabled:cursor-not-allowed
            disabled:bg-gray-400
          "
        >
          <Send size={18} />

          {loading ? "Thinking..." : "Send"}
        </button>

      </div>
    </div>
  );
}

export default ChatInput;