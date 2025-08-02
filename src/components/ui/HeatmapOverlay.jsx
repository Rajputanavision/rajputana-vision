// src/components/ui/HeatmapOverlay.jsx
import React from 'react';

const HeatmapOverlay = ({ marketData }) => {
  if (!marketData || !Array.isArray(marketData)) return null;

  return (
    <div className="grid grid-cols-6 gap-2 p-4">
      {marketData.map((item, index) => {
        const strength = Math.min(Math.abs(item.close - item.open), 50);
        const color = item.close > item.open ? 'bg-green-500' : 'bg-red-500';

        return (
          <div
          key={index}
          className="rounded-lg"
          style={{ height: '${strength * 2}px', backgroundColor: color }}
          title={'Open: ${item.open}, Close: ${item.close}'}
          />
        );
      })}
    </div>
  );
};

export default HeatmapOverlay;