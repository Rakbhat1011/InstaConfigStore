const express = require("express");
const { getConfig, updateConfig } = require("../controllers/configController");
const pool = require("../config/db");


const router = express.Router();


// POST /config
router.post("/", async (req, res) => {
    const { key, value, main_config, country } = req.body;
    try {
      await pool.query(`
        INSERT INTO configurations (main_config, country, key, value)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (main_config, country, key)
        DO UPDATE SET value = EXCLUDED.value
      `, [main_config, country, key, value]);
      
      res.json({ message: "Updated successfully" });
    } catch (err) {
      console.error("❌ Error updating config:", err.message);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });
  

router.get("/", async (req, res) => {
    try {
      const result = await pool.query("SELECT * FROM configurations");
      res.json(result.rows);
    } catch (err) {
      console.error("Error fetching all configs:", err.message);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });


router.get("/main-configs", async (req, res) => {
    try {
      const result = await pool.query("SELECT DISTINCT main_config FROM configurations");
      res.json(result.rows.map(row => row.main_config));
    } catch (err) {
      console.error("❌ Error fetching main configs:", err.message);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });
  
  
  router.get("/main-configs/:mainConfig/countries", async (req, res) => {
    const { mainConfig } = req.params;
    try {
      const result = await pool.query(
        "SELECT DISTINCT country FROM configurations WHERE main_config = $1",
        [mainConfig]
      );
      res.json(result.rows.map(row => row.country));
    } catch (err) {
      console.error("❌ Error fetching countries:", err.message);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });

  router.get("/main-configs/:mainConfig/:country", async (req, res) => {
    const { mainConfig, country } = req.params;
    try {
      const result = await pool.query(
        "SELECT key, value FROM configurations WHERE main_config = $1 AND country = $2",
        [mainConfig, country]
      );
      res.json(result.rows);
    } catch (err) {
      console.error("❌ Error fetching configs for country:", err.message);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });
  
  router.get("/:key", getConfig);

  router.delete("/main-configs/:mainConfig", async (req, res) => {
    const { mainConfig } = req.params;
    try {
      await pool.query("DELETE FROM configurations WHERE main_config = $1", [mainConfig]);
      res.json({ message: `MainConfig '${mainConfig}' deleted.` });
    } catch (err) {
      console.error("❌ Error deleting main config:", err.message);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });
  
  router.put("/main-configs/:oldName", async (req, res) => {
    const { oldName } = req.params;
    const { newName } = req.body;
  
    try {
      await pool.query(
        "UPDATE configurations SET main_config = $1 WHERE main_config = $2",
        [newName, oldName]
      );
      res.json({ message: "Main config renamed" });
    } catch (err) {
      console.error("❌ Rename failed:", err.message);
      res.status(500).json({ error: "Failed to rename" });
    }
  });
  

  module.exports = router;
  