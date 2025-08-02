import React from "react"; import { Link } from "react-router-dom";

export default function Home() { return ( <div className="min-h-screen bg-black text-white px-6 py-12"> <div className="max-w-6xl mx-auto text-center"> <h1 className="text-5xl font-bold mb-4 text-purple-500">Rajputana Vision Dashboard</h1> <p className="text-lg mb-10 text-gray-300"> Your gateway to AI-powered trading, smart money insights, and community intelligence. </p>

<div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
      <div className="bg-gray-900 p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-bold text-white mb-2">Liquidity Zones</h2>
        <p className="text-sm text-gray-400">High Activity</p>
      </div>
      <div className="bg-gray-900 p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-bold text-white mb-2">Order Block Forming</h2>
        <p className="text-sm text-gray-400">In Progress</p>
      </div>
      <div className="bg-gray-900 p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-bold text-white mb-2">Smart Money Bias</h2>
        <p className="text-sm text-gray-400">Bearish</p>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-gray-800 p-6 rounded-xl">
        <h3 className="text-lg font-bold text-pink-400 mb-1">Voice Alerts by Vision AI</h3>
        <p className="text-gray-400 text-sm">
          Detects trap moves using candle volume + retail psychology.
        </p>
      </div>
      <div className="bg-gray-800 p-6 rounded-xl">
        <h3 className="text-lg font-bold text-orange-400 mb-1">Institutional Trap Meter</h3>
        <p className="text-gray-400 text-sm">
          Detects trap moves using OB, CHoCH, BOS & FVG.
        </p>
      </div>
    </div>

    <div className="mt-12 flex flex-col items-center space-y-4">
      <Link to="/tracker">
        <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-full shadow-xl">
          🚀 Explore Features
        </button>
      </Link>
      <Link to="/community">
        <button className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-6 rounded-full shadow-xl">
          💬 Join Market Adda
        </button>
      </Link>
    </div>
  </div>
</div>

); }