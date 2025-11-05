import React, { useState } from "react";

export default function Dashboard() {
  const [region, setRegion] = useState("EU");
  const [volume, setVolume] = useState(50);

  const recommendations = {
    EU: "Uplift 40% SAF at Amsterdam and 30% at Frankfurt to meet 2025 mandates.",
    US: "Uplift 20% SAF at JFK, 25% at LAX to stay cost optimal.",
    Asia: "Focus on Singapore (30%) and Tokyo (20%) for regional compliance.",
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center text-emerald-700 mb-6">
        SAF Optimization Intelligence
      </h1>

      <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow">
        <label className="block text-gray-700 mb-2 font-semibold">Select Region:</label>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        >
          <option value="EU">Europe</option>
          <option value="US">United States</option>
          <option value="Asia">Asia</option>
        </select>

        <label className="block text-gray-700 mb-2 font-semibold">
          Adjust SAF Uplift Volume (%):
        </label>
        <input
          type="range"
          min="10"
          max="100"
          value={volume}
          onChange={(e) => setVolume(e.target.value)}
          className="w-full"
        />
        <p className="text-sm text-gray-500 mt-1">Volume: {volume}%</p>

        <div className="mt-6 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
          <h2 className="font-semibold text-emerald-700 mb-2">AI Recommendation:</h2>
          <p>{recommendations[region]}</p>
        </div>
      </div>
    </div>
  );
}
