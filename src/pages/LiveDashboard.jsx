import React from "react";
import SmartInterface from "./LiveTracker/SmartInterface";
import TrendChart from "../components/ui/TrendChart";
import HeatmapOverlay from "../components/ui/HeatmapOverlay";
import ConfidenceMeter from "../components/ui/ConfidenceMeter";
import InstitutionalTrapMeter from "../components/ui/InstitutionalTrapMeter";

const LiveDashboard = () => {
  return (
    <div className="bg-black min-h-screen text-white p-6 space-y-8">
      <h1 className="text-3xl font-bold text-center text-pink-500">📈 Live Market Intelligence</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <SmartInterface />
        <TrendChart />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <HeatmapOverlay />
        <ConfidenceMeter />
        <InstitutionalTrapMeter />
      </div>
    </div>
  );
};

export default LiveDashboard;