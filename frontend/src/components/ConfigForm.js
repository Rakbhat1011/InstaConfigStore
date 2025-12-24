import React, { useState } from "react";
import axios from "axios";

const ConfigForm = ({ onConfigUpdate }) => {
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(process.env.REACT_APP_API_URL, { key, value });
      onConfigUpdate(key, value);
      setKey("");
      setValue("");
    } catch (error) {
      console.error("Error updating config:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-2">
      <input
        className="border p-2 w-full"
        type="text"
        placeholder="Key"
        value={key}
        onChange={(e) => setKey(e.target.value)}
        required
      />
      <input
        className="border p-2 w-full"
        type="text"
        placeholder="Value"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        required
      />
      <button className="bg-blue-500 text-white px-4 py-2" type="submit">
        Save Config
      </button>
    </form>
  );
};

export default ConfigForm;
