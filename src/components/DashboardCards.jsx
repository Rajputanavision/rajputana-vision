// src/components/DashboardCards.jsx
import React from "react";

const stats = [
  { title: "Liquidity Zones", value: "High Activity", color: "from-[#00c6ff] to-[#0072ff]" },
  { title: "Order Block Forming", value: "In Progress", color: "from-[#f953c6] to-[#b91d73]" },
  { title: "Smart Money Bias", value: "Bearish", color: "from-[#fc466b] to-[#3f5efb]" },
  { title: "Retail Trap Meter", value: "85%", color: "from-[#00b09b] to-[#96c93d]" }
];

export default function DashboardCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10 px-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={'bg-gradient-to-br ${stat.color} text-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300'}
        >
          <h2 className="text-lg font-bold">{stat.title}</h2>
          <p className="text-2xl mt-2 font-semibold">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}