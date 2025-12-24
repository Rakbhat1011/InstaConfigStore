const WebSocket = require("ws");

const startWebSocketServer = (server, consumer) => {
  const wss = new WebSocket.Server({ server });

  // Client connection event
  wss.on("connection", (ws) => {
    console.log("✅ WebSocket client connected");

    // Send welcome message
    ws.send(JSON.stringify({ message: "Connected to WebSocket" }));

    // Handle client disconnect
    ws.on("close", () => {
      console.log("❌ WebSocket client disconnected");
    });

    // Log WebSocket errors
    ws.on("error", (err) => {
      console.error("🚨 WebSocket error:", err.message);
    });
  });

  // Kafka → WebSocket broadcast
  consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      try {
        const key = message.key?.toString();
        const value = message.value?.toString();

        console.log("📦 Kafka message received:");
        console.log("→ Key:", key);
        console.log("→ Value:", value);

        const payload = JSON.stringify({ key, value });

        wss.clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(payload);
          }
        });
      } catch (err) {
        console.error("❌ Error broadcasting Kafka message:", err.message);
      }
    },
  });

  console.log("🚀 WebSocket server running");
};

module.exports = startWebSocketServer;
