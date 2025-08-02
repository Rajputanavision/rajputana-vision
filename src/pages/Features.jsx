import React from "react"; import { Zap, Brain, Users, Globe, BookOpen, Activity } from "lucide-react";

const features = [ { title: "AI News Pulse", description: "Stay updated with real-time AI-curated financial news alerts.", icon: <Zap size={28} className="text-[#2d2dff]" />, }, { title: "Smart Money Insights", description: "Track BOS, CHoCH, FVG, OB and institutional footprints live.", icon: <Brain size={28} className="text-[#ff2dfd]" />, }, { title: "Market Adda", description: "Engage with the trader community via chat, voice & charts.", icon: <Users size={28} className="text-[#00ffaa]" />, }, { title: "Vision AI Weekly", description: "Get video outlooks on upcoming market behavior, auto-generated.", icon: <Activity size={28} className="text-[#ff8c00]" />, }, { title: "Multilingual Support", description: "Hindi & English support, more coming soon for Bharat traders.", icon: <Globe size={28} className="text-[#2d2dff]" />, }, { title: "Trader Soul", description: "Motivation, health, and personality content for trader mindset.", icon: <BookOpen size={28} className="text-[#ff2dfd]" />, }, ];

export default function Features() { return ( <div className="min-h-screen bg-gradient-to-br from-[#0f0f0f] via-[#141414] to-[#1c1c1c] px-6 py-12 text-white"> <div className="max-w-6xl mx-auto text-center"> <h1 className="text-4xl font-extrabold bg-gradient-to-r from-[#2d2dff] to-[#ff2dfd] bg-clip-text text-transparent drop-shadow-md"> Rajputana Vision — Core Features </h1> <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto"> Explore the powerful tools and real-time market intelligence inside your AI-powered trading hub. </p>

<div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {features.map((feature, index) => (
        <div
          key={index}
          className="bg-[#1f1f1f] border border-[#2d2dff40] rounded-xl p-6 shadow-lg hover:shadow-[0_0_20px_#2d2dff40] transition-all"
        >
          <div className="mb-4">{feature.icon}</div>
          <h3 className="text-xl font-semibold text-white mb-2">
            {feature.title}
          </h3>
          <p className="text-gray-400 text-sm">{feature.description}</p>
        </div>
      ))}
    </div>

    <div className="mt-16 text-sm text-gray-500">
      <p>
        Designed by <span className="text-[#ff2dfd] font-semibold">Vision AI</span> — Empowering Rajputana Traders
      </p>
    </div>
  </div>
</div>

); }