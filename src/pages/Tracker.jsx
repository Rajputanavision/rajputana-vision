// src/pages/Tracker.jsx
import VoiceAssistant from "../components/VoiceAssistant";

export default function Tracker() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
          📊 Live Algo Tracker
        </h1>

        <div className="bg-[#1a1a1a] p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">🎯 Market Phase Detection</h2>
          <p className="text-gray-400 mb-6">
            Detects Accumulation, Manipulation, Expansion, or Distribution in real time.
          </p>

          <h2 className="text-2xl font-semibold mb-4">🧠 Smart Money Bias Filter</h2>
          <p className="text-gray-400 mb-6">
            Shows live institutional intent using BOS, CHoCH, OB & FVG.
          </p>

          <h2 className="text-2xl font-semibold mb-4">🔥 Institutional Trap Meter</h2>
          <p className="text-gray-400 mb-6">
            Detects trap moves using candle volume + retail psychology.
          </p>

          <h2 className="text-2xl font-semibold mb-4">📢 Voice Alerts by Vision AI</h2>
          <VoiceAssistant message="Smart money trap confirmed! Watch liquidity sweep!" />
        </div>
      </div>
    </div>
  );
}