const functions = require("firebase-functions");
const axios = require("axios");
const cors = require("cors")({ origin: true });

exports.fetchMarketData = functions.https.onRequest((req, res) => {
  cors(req, res, async () => {
    try {
      const symbol = req.query.symbol || "XAU/USD";
      const interval = req.query.interval || "1min";

      const response = await axios.get('https://api.twelvedata.com/time_series', {
        params: {
          symbol: symbol,
          interval: interval,
          apikey: "501gdPXc089kWvGQgyAc7GxJTD0UmPZa" // Your secret API key
        }
      });

      res.status(200).json(response.data);
    } catch (error) {
      console.error("Proxy error:", error.message);
      res.status(500).json({ error: "Internal Proxy Error" });
    }
  });
});