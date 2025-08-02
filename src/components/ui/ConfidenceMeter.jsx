// src/components/ui/ConfidenceMeter.jsx
import React from 'react';

const ConfidenceMeter = ({ marketData }) => {
  if (!marketData || !Array.isArray(marketData) || marketData.length === 0) {
    return null;
  }

  const recent = marketData[marketData.length - 1];
  const confidence = Math.min(Math.abs(recent.close - recent.open) * 2, 100); // Max 100%
  const color = recent.close > recent.open ? 'bg-green-500' : 'bg-red-500';

  return (
    <>
    <div className="p-4 text-white">
      <h2 className="text-lg font-bold mb-2">Institutional Confidence</h2>
      <div className="w-full bg-gray-700 rounded-full h-6">
        <div
          className={'h-6 rounded-full ${color}'}
          style={'{ width: ${confidence}% }'}
        ></div>
      </div>
      <p className="text-sm mt-1">Confidence Level: {confidence.toFixed(1)}%</p>
    </div>
    </>
  );
};

export default ConfidenceMeter;