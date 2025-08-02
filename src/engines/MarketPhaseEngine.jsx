// src/engines/MarketPhaseEngine.jsx

const MarketPhaseEngine = (data) => {
  const latest = data[data.length - 1];
  if (!latest) return "No data";

  const priceChange = latest.close - latest.open;

  if (priceChange > 5) return "Expansion 🔥";
  else if (priceChange < -5) return "Distribution 🧊";
  else return "Accumulation 🤝";
};

export default MarketPhaseEngine;