import React, { useEffect, useState } from "react";

const WebSocketStatus = ({ onConfigUpdate }) => {
  const [status, setStatus] = useState("Disconnected");

  useEffect(() => {
    const socket = new WebSocket(process.env.REACT_APP_WEBSOCKET_URL);

    socket.onopen = () => {
      console.log("✅ WebSocket connected");
      setStatus("Connected");
    };

    socket.onclose = (e) => {
      console.warn("❌ WebSocket disconnected", e);
      setStatus("Disconnected");
    };

    socket.onerror = (err) => {
      console.error("🚨 WebSocket error:", err.message);
    };

    socket.onmessage = (msg) => {
      try {
        const data = JSON.parse(msg.data);
        if (data.key && data.value) {
          console.log("📨 Config update received:", data);
          onConfigUpdate(data.key, data.value);
        }
      } catch (e) {
        console.warn("⚠️ Invalid WebSocket message:", msg.data);
      }
    };

    return () => socket.close();
  }, [onConfigUpdate]);

  return <div className="text-sm p-2">WebSocket: {status}</div>;
};

export default WebSocketStatus;
