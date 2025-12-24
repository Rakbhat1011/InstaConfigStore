import React, { useEffect, useState } from "react";
import axios from "axios";
import ConfigList from "./components/ConfigList";
import ConfigForm from "./components/ConfigForm";
import WebSocketStatus from "./components/WebSocketStatus";
import { BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import MainConfigList from "./components/MainConfigList";
import MainConfigDetails from "./components/MainConfigDetails";



function App() {
  const [configs, setConfigs] = useState({});

  useEffect(() => {
    const fetchAllConfigs = async () => {
      try {
        const res = await axios.get(process.env.REACT_APP_API_URL); // fetches all configs
        const configs = {};

        res.data.forEach((config) => {
          configs[config.key] = config.value;
        });

        setConfigs(configs);
      } catch (err) {
        console.error("❌ Error fetching configurations:", err.message);
      }
    };

    fetchAllConfigs();
  }, []);

  const updateConfig = (key, value) => {
    setConfigs((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Router>
      <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold text-center mb-6">
  <Link to="/" className="text-blue-600 hover:underline">InstaConfigStore</Link>
</h1>
        <Routes>
          <Route path="/" element={<MainConfigList />} />
          <Route path="/main-configs/:mainConfig" element={<MainConfigDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
