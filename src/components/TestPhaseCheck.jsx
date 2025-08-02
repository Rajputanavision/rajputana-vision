import { detectMarketPhase } from "@/utils/MarketPhaseEngine";

const dummyData = [
  { open: 100, close: 102, high: 103, low: 99 },
  { open: 102, close: 101, high: 104, low: 100 },
  { open: 101, close: 100, high: 102, low: 98 },
];

const phase = detectMarketPhase(dummyData);
console.log("Current Market Phase:", phase);