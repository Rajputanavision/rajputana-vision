// src/components/ui/InstitutionalTrapMeter.jsx
import React from "react";

const InstitutionalTrapMeter = ({ trapStrength }) => {
  const getColor = (strength) => {
    if (strength > 75) return "bg-red-500";
    if (strength > 50) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <>
    <div className="mt-4 p-4 bg-gray-900 rounded shadow">
      <p className="text-white font-bold mb-1">Institutional Trap Meter</p>
      <div className="w-full h-4 bg-gray-700 rounded">
        <div
          className={'h-4 ${getColor(trapStrength)} rounded}'}
          style={{ width: '${trapStrength}%' }}
        ></div>
      </div>
      <p className="text-sm text-white mt-1">Trap Strength: {trapStrength}%</p>
    </div>
    </>
  );
};

export default InstitutionalTrapMeter;