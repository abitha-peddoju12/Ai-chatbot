import { useEffect, useRef } from "react";
import Message from "./Message";

function ChatBox({ messages, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  return (
    <div className="flex-1 overflow-y-auto px-6 py-8">
      <div className="max-w-4xl mx-auto space-y-6">

        {messages.length === 0 && !loading ? (
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <h2 className="mb-3 text-4xl font-bold text-gray-800">
                Welcome!
              </h2>

              <p className="text-lg text-gray-500">
                Ask me anything.
              </p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg, index) => (
              <Message
                key={index}
                sender={msg.sender}
                text={msg.text}
              />
            ))}

            {loading && (
              <div className="flex items-start gap-3">

                {/* AI Avatar */}
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">

                  {/* Put bot.gif inside public folder */}
                  <img
                    src="/bot.gif"
                    alt="AI"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src =
                        "https://cdn-icons-png.flaticon.com/512/4712/4712109.png";
                    }}
                  />

                </div>

                <div className="bg-white border rounded-2xl px-5 py-4 shadow-sm">

                  <div className="flex gap-1">

                    <span className="h-2 w-2 rounded-full bg-blue-500 animate-bounce"></span>

                    <span
                      className="h-2 w-2 rounded-full bg-blue-500 animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></span>

                    <span
                      className="h-2 w-2 rounded-full bg-blue-500 animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></span>

                  </div>

                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </>
        )}

      </div>
    </div>
  );
}

export default ChatBox;