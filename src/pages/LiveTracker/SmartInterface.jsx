// src/components/ui/SmartInterface.jsx
import React, { useEffect, useState } from 'react';
import TrendChart from "../../components/ui/TrendChart";
import HeatmapOverlay from "../../components/ui/HeatmapOverlay";
import ConfidenceMeter from "../../components/ui/ConfidenceMeter";
// import InstitutionalTrapMeter from './InstitutionalTrapMeter'; // Optional

const SmartInterface = () => {
  const [marketData, setMarketData] = useState([]);

  useEffect(() => {
    const fetchMarketData = async () => {
      try {
        const response = await fetch(
          'https://api.twelvedata.com/time_series?symbol=XAU/USD&interval=1min&apikey=501gdPXc089kWvGQgyAc7GxJTD0UmPZa'
        );
        const data = await response.json();
        if (data && data.values) {
          const reversed = data.values.reverse(); // Latest last
          const cleaned = reversed.map(item => ({
            time: item.datetime,
            open: parseFloat(item.open),
            high: parseFloat(item.high),
            low: parseFloat(item.low),
            close: parseFloat(item.close),
          }));
          setMarketData(cleaned);
        } else {
          console.error("API returned unexpected structure", data);
        }
      } catch (error) {
        console.error("Error fetching market data:", error);
      }
    };

    fetchMarketData();
    const interval = setInterval(fetchMarketData, 60000); // Refresh every 1 min
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 grid gap-6">
      <h1 className="text-2xl font-bold text-white mb-4">📡 Smart Interface (Live AI)</h1>

      <TrendChart marketData={marketData} />
      <HeatmapOverlay marketData={marketData} />
      <ConfidenceMeter marketData={marketData} />
      {/* <InstitutionalTrapMeter marketData={marketData} /> */}
    </div>
  );
};

export default SmartInterface;