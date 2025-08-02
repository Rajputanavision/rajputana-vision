import React, { useState } from "react";

const TradingPost = () => {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");

  const handlePost = () => {
    if (text.trim() === "") return;
    setPosts([...posts, text]);
    setText("");
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg text-white">
      <h2 className="text-xl font-semibold mb-2">📊 Share Trading Analysis</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your analysis..."
        className="w-full p-2 rounded bg-gray-700 text-white"
        rows={3}
      />
      <button onClick={handlePost} className="mt-2 bg-green-600 px-4 py-1 rounded">
        Post
      </button>
      <div className="mt-4 space-y-2">
        {posts.map((p, idx) => (
          <div key={idx} className="bg-black p-2 rounded text-sm">📝 {p}</div>
        ))}
      </div>
    </div>
  );
};

export default TradingPost;