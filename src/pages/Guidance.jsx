import { Lightbulb, ShieldCheck, TrendingUp, AlertTriangle, BrainCircuit } from "lucide-react";

export default function Guidance() { const topics = [ { icon: <Lightbulb size={28} className="text-yellow-400" />, title: "Equity Management", description: "Master risk percentage models, lot sizing techniques, and capital compounding strategies." }, { icon: <ShieldCheck size={28} className="text-blue-400" />, title: "Trade Management", description: "Learn breakeven tactics, trailing SL, and risk-reward discipline for consistent gains." }, { icon: <TrendingUp size={28} className="text-green-400" />, title: "Stoploss Control", description: "Avoid emotional stoplosses, use ATR-based SL for smarter exits." }, { icon: <AlertTriangle size={28} className="text-red-400" />, title: "Leverage Misuse Awareness", description: "Understand how overleverage can destroy accounts, especially in forex." }, { icon: <BrainCircuit size={28} className="text-pink-400" />, title: "Trader Soul (Motivation)", description: "Build discipline, mental strength, and self-awareness with real-life narratives." } ];

return ( <div className="min-h-screen bg-gradient-to-br from-[#0f0f0f] via-[#141414] to-[#1c1c1c] text-white px-6 py-10"> <div className="max-w-5xl mx-auto"> <h1 className="text-4xl font-extrabold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-[#2d2dff] to-[#ff2dfd]"> Trading Guidance </h1>

<p className="text-center text-gray-400 max-w-2xl mx-auto mb-10">
      Learn trading psychology, risk mastery, and mental discipline to conquer the market with wisdom.
    </p>

    <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-2">
      {topics.map((item, idx) => (
        <div
          key={idx}
          className="bg-[#1f1f1f] border border-[#2d2d2d] rounded-2xl p-6 shadow-lg hover:shadow-[0_0_20px_#2d2dff30] transition"
        >
          <div className="flex items-center gap-4 mb-3">
            {item.icon}
            <h2 className="text-xl font-semibold text-white">
              {item.title}
            </h2>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            {item.description}
          </p>
        </div>
      ))}
    </div>

    <p className="mt-12 text-center text-sm text-gray-500">
      Powered by <span className="text-[#ff2dfd] font-semibold">Vision AI</span>
    </p>
  </div>
</div>

); }