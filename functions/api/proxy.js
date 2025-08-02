export default async function handler(req, res) {
  const { symbol, interval } = req.query;

  const response = await fetch('https://api.twelvedata.com/time_series?symbol=${symbol}&interval=${interval}&apikey=YOUR_API_KEY_HERE');
  const data = await response.json();

  res.status(200).json(data);
}