const express = require("express");
const http = require("http");
const cors = require("cors");
const dotenv = require("dotenv");

const configRoutes = require("./routes/configRoutes");
const startWebSocketServer = require("./websocket/wsServer");
const { initKafka, getKafka } = require("./config/kafka");

dotenv.config();

const app = express();
const server = http.createServer(app);

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));
app.use(express.json());
app.use("/config", configRoutes);

// ✅ Wait for Kafka first, then start WebSocket server
(async () => {
  await initKafka();
  const { consumer } = getKafka();
  startWebSocketServer(server, consumer);
})();

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
