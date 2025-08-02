import React from 'react';

const LiveChat = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] p-4">
      <div className="max-w-3xl mx-auto rounded-2xl shadow-2xl bg-white/10 backdrop-blur-sm text-white p-6 space-y-4 border border-white/20">
        <h1 className="text-3xl font-bold text-center text-blue-300 drop-shadow-md">
          👥 Rajputana Live Chat
        </h1>

        <div className="h-[400px] overflow-y-scroll bg-black/30 rounded-xl p-4 space-y-3 border border-white/10">
          {/* Example messages */}
          <div className="bg-white text-black rounded-lg p-2 max-w-[70%]">Hey! This is a public message!</div>
          <div className="bg-blue-500 text-white rounded-lg p-2 max-w-[70%] ml-auto">Hello! Welcome to Rajputana Vision!</div>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 rounded-xl px-4 py-2 text-black"
          />
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl shadow-md">
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveChat;