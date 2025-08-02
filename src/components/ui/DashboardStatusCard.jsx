import React from "react";

const DashboardStatusCard = ({ phase, bias, trapConfidence }) => {
  return (
    <div className="bg-[#1c1c1c] text-white p-4 rounded-xl shadow-md border border-yellow-500 w-full max-w-md mx-auto mb-4">
      <h2 className="text-lg font-bold mb-3 text-yellow-400">Live Algo Summary</h2>

      <div className="mb-2">
        <span className="font-semibold">Market Phase: </span>
        <span className="text-blue-400">{phase}</span>
      </div>

      <div className="mb-2">
        <span className="font-semibold">Smart Money Bias: </span>
        <span
          className={
            bias === "Bullish"
              ? "text-green-400"
              : bias === "Bearish"
              ? "text-red-400"
              : "text-gray-300"
          }
        >
          {bias}
        </span>
      </div>

      <div>
        <span className="font-semibold">Institutional Trap Meter: </span>
        <div className="w-full bg-gray-700 rounded-full h-4 mt-1">
          <div
            className="bg-yellow-400 h-4 rounded-full"
            style={{ width: '${trapConfidence}%' }}
          ></div>
        </div>
        <p className="text-xs mt-1 text-gray-400">{trapConfidence}% trap confirmation</p>
      </div>
    </div>
  );
};

export default DashboardStatusCard;