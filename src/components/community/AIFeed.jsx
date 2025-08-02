// src/components/community/AIFeed.jsx
import React from "react";

const AIFeed = () => {
  const dummyPosts = [
    {
      id: 1,
      time: "9:15 AM - Jul 31, 2025",
      content:
        "📈 Gold is approaching a major resistance zone near $2,375. Watch for possible breakout or rejection.",
    },
    {
      id: 2,
      time: "10:30 AM - Jul 31, 2025",
      content:
        "💡 Smart money accumulation detected in London session. Expect high volatility in New York open.",
    },
    {
      id: 3,
      time: "12:00 PM - Jul 31, 2025",
      content:
        "🚨 Liquidity sweep completed below $2,360. Possible reversal setup forming with bullish imbalance.",
    },
  ];

  return (
    <div className="bg-[#0a0a1f] p-4 rounded-lg text-white shadow-xl mt-8">
      <h2 className="text-2xl font-bold mb-4 border-b border-gray-600 pb-2">
        🔍 AI Market Feed
      </h2>
      {dummyPosts.map((post) => (
        <div
          key={post.id}
          className="bg-[#1a1a3a] p-4 mb-4 rounded-lg shadow hover:scale-[1.01] transition"
        >
          <div className="text-sm text-gray-400 mb-1">{post.time}</div>
          <div className="text-base">{post.content}</div>
        </div>
      ))}
    </div>
  );
};

export default AIFeed;