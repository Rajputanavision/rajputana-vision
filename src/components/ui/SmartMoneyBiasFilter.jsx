// src/components/ui/SmartMoneyBiasFilter.jsx

const SmartMoneyBiasFilter = (data) => {
  if (!data || data.length < 3) return "Insufficient data";

  const last = data.slice(-3);
  const direction = last.every(c => c.close > c.open) ? "Bullish 📈" :
                    last.every(c => c.close < c.open) ? "Bearish 📉" : "Neutral ⚖";

  return direction;
};

export default SmartMoneyBiasFilter;