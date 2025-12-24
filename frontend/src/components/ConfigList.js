import React from "react";

const ConfigList = ({ configs }) => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Configurations</h2>
      {Object.keys(configs).length === 0 ? (
        <p className="text-gray-500">No configurations found.</p>
      ) : (
        <ul className="space-y-2">
          {Object.entries(configs).map(([key, value]) => (
            <li key={key} className="border p-3 rounded shadow-sm">
              <strong>{key}</strong>: {value}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ConfigList;
