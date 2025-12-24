const { createClient } = require("redis");
require("dotenv").config();

const client = createClient({
  url: `redis://${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || '6379'}`
});

client.on("error", (err) => console.error("Redis Client Error:", err));

// Connect when this file is loaded
(async () => {
  try {
    await client.connect();
    console.log("✅ Connected to Redis");
  } catch (err) {
    console.error("❌ Redis connection failed:", err.message);
  }
})();

module.exports = client;
