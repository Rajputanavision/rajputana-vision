// src/components/ui/TrendChart.jsx
import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const TrendChart = ({ marketData }) => {
  if (!marketData || !Array.isArray(marketData)) return null;

  const chartData = {
    labels: marketData.map((_, i) => i + 1),
    datasets: [
      {
        label: 'Close Price',
        data: marketData.map((item) => item.close),
        fill: false,
        borderColor: 'rgba(75,192,192,1)',
        tension: 0.1,
      },
    ],
  };

  return (
    <div className="p-4 bg-gray-900 rounded-lg">
      <Line data={chartData} />
    </div>
  );
};

export default TrendChart;