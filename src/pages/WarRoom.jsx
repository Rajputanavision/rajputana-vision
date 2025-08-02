import React from "react"; 
import { Volume2, AlertTriangle, Bot, Mic } from "lucide-react";
import VoiceAssistant from "../components/ui/VoiceAssistant";

export default function WarRoom() { return ( <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a] text-white p-6"> <VoiceAssistant message="Institutional trap detected near liquidity pool. Stay alert." language="en-IN" /> {/* Header */} <div className="text-3xl font-extrabold text-center mb-10"> 🔥 Vision AI War Room <p className="text-sm text-gray-400 mt-2"> Live Market Surveillance | AI Alerts | Trader Protection </p> </div>

{/* Voice Alert Panel */}
  <div className="bg-[#121212] rounded-2xl p-6 shadow-xl mb-8">
    <div className="flex items-center gap-4 mb-4">
      <Volume2 className="text-blue-400" />
      <h2 className="text-xl font-bold">Voice Alert System</h2>
    </div>
    <p className="text-gray-400 text-sm mb-2">
      ⚙ Current Voice Mode: <span className="text-green-400">Hindi</span> (Auto-switch enabled)
    </p>
    <div className="flex gap-2 mt-4">
      <button className="bg-[#2d2dff] hover:bg-[#1f1fff] text-white px-4 py-2 rounded-lg">Test Alert</button>
      <button className="bg-[#ff2dfd] hover:bg-[#e600e6] text-white px-4 py-2 rounded-lg">Switch Language</button>
    </div>
  </div>

  {/* Real-time Setup Confirmation */}
  <div className="grid md:grid-cols-2 gap-6 mb-8">
    <div className="bg-[#161616] p-6 rounded-2xl shadow-md">
      <div className="flex items-center gap-3 mb-3">
        <Bot className="text-yellow-400" />
        <h3 className="font-semibold">Latest Setup Confirmation</h3>
      </div>
      <p className="text-sm text-gray-300">
        ✅ BOS + FVG alignment confirmed on XAUUSD (15m). Possible reversal.
      </p>
    </div>

    {/* Trap Alert Panel */}
    <div className="bg-[#220000] p-6 rounded-2xl shadow-md border border-red-700">
      <div className="flex items-center gap-3 mb-3">
        <AlertTriangle className="text-red-500 animate-pulse" />
        <h3 className="font-semibold text-red-300">Trap Alert Detected</h3>
      </div>
      <p className="text-sm text-red-100">
        🛑 Retail traders entering aggressively at liquidity zone. Smart money trap suspected.
      </p>
    </div>
  </div>

  {/* AI Chat Insight (Mock bubble) */}
  <div className="bg-[#101010] rounded-xl px-4 py-6 shadow-inner">
    <div className="flex items-start gap-3">
      <div className="bg-[#2d2dff] text-white p-3 rounded-full">
        <Mic size={20} />
      </div>
      <div>
        <p className="text-sm text-gray-400">Vision AI says:</p>
        <p className="text-base text-white mt-1">
          "Liquidity swept and BOS confirmed. Avoid breakout entries here."
        </p>
      </div>
    </div>
  </div>
</div>

); }