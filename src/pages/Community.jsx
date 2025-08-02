import { useState } from "react";
import { SendHorizontal } from "lucide-react";

export default function Community() {
  const [messages, setMessages] = useState([
    { sender: "Vision AI", text: "Welcome to the Rajputana Vision Community!" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim() === "") return;

    const newMessage = { sender: "You", text: input };
    setMessages([...messages, newMessage]);
    setInput("");

    // Simulated AI reply (You can later connect to real AI like GPT)
    setTimeout(() => {
      const aiReply = {
        sender: "Vision AI",
        text: "I'm here to help you! Please ask anything.",
      };
      setMessages((prev) => [...prev, aiReply]);
    }, 800);
  };

  return (
    <div className="flex flex-col h-screen p-4 bg-[#121212] text-white">
      {/* Chat Box */}
      <div className="flex-1 overflow-y-auto space-y-2 mb-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={'flex ${msg.sender === "You" ? "justify-end" : "justify-start"}'}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-2xl shadow-md text-sm whitespace-pre-wrap ${
                msg.sender === "You"
                  ? "bg-[#2d2dff] text-white"
                  : "bg-white text-black"
              }`}
            >
              <span className="font-semibold text-xs block mb-1">
                {msg.sender}
              </span>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input Box */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 px-4 py-2 rounded-xl bg-[#1e1e1e] text-white focus:outline-none border border-[#444]"
        />
        <button
          onClick={sendMessage}
          className="bg-[#2d2dff] hover:bg-[#1e1edc] p-2 rounded-full"
        >
          <SendHorizontal size={20} />
        </button>
      </div>
    </div>
  );
}