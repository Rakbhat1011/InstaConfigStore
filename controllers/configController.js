const pool = require("../config/db");
const redis = require("../config/redis");
const { producer } = require("../config/kafka");

const { getKafka } = require("../config/kafka");


const getConfig = async (req, res) => {
  const { key } = req.params;

  try {
      console.log("🔍 GET /config/", key);
  
      // Check Redis
      const cachedValue = await redis.get(key);
      console.log("🧠 From Redis:", cachedValue);
  
      if (cachedValue) {
        return res.json({ source: "cache", value: cachedValue });
      }
  
      // Check PostgreSQL
      const result = await pool.query("SELECT value FROM configurations WHERE key = $1", [key]);
      console.log("🐘 From PostgreSQL:", result.rows);
  
      if (result.rows.length === 0) {
        return res.status(404).json({ error: "Key not found" });
      }
  
      await redis.setEx(key, 3600, result.rows[0].value); // cache for next time
      return res.json({ source: "database", value: result.rows[0].value });
  
    } catch (error) {
      console.error("❌ DB/Redis error:", error.message);
      res.status(500).json({ error: error.message });
    }
  };
  

const updateConfig = async (req, res) => {
  const { key, value } = req.body;

  try { 
    await pool.query("INSERT INTO configurations (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = $2", [key, value]);
    await redis.del(key);
    const { producer } = getKafka();
    await producer.send({ topic: "config-updates", 
    messages: [{ key: key.toString(),
      value: JSON.stringify({ key, value }), }] });
    return res.json({ message: "Configuration updated" });
  } catch (error) {
    console.error("❌ updateConfig failed:", error.message);
    return res.status(500).json({ error: error.message }); // Return actual error
  }
};

module.exports = { getConfig, updateConfig };
