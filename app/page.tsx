"use client";
import { useState } from "react";

const PRIORITIES = ["Carbon Reduction", "Biodiversity Protection", "Water Conservation"];
const COMFORT_LEVELS = ["Basic/Backpacker", "Moderate/Boutique", "Luxury/Eco-Lodge"];

export default function Home() {
  const [destination, setDestination] = useState("");
  const [priority, setPriority] = useState(PRIORITIES[0]);
  const [comfort, setComfort] = useState(COMFORT_LEVELS[1]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ destination, priority, comfort }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate");
      setResult(data.result || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3 text-red-400">🌿 Eco-Tourism Advisor</h1>
          <p className="text-gray-400 text-lg">Plan low-impact trips that protect the planet</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-800/60 backdrop-blur rounded-2xl p-8 border border-gray-700/50 shadow-2xl space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Destination</label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Costa Rica, Kyoto, Iceland"
              className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Environmental Priority</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PRIORITIES.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium border transition ${
                    priority === p
                      ? "bg-red-500/20 border-red-500 text-red-400"
                      : "bg-gray-900/80 border-gray-600 text-gray-400 hover:border-gray-500"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Comfort Level</label>
            <select
              value={comfort}
              onChange={(e) => setComfort(e.target.value)}
              className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition appearance-none"
            >
              {COMFORT_LEVELS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-500 disabled:bg-red-800 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="animate-spin">⚙️</span>
                Finding eco-options...
              </>
            ) : (
              "🌱 Get Eco-Tourism Plan"
            )}
          </button>
        </form>

        {error && (
          <div className="mt-4 bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-400 text-sm">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-6 bg-gray-800/60 backdrop-blur rounded-2xl p-8 border border-gray-700/50 shadow-2xl">
            <h2 className="text-xl font-semibold text-red-400 mb-4">Your Eco-Tourism Plan</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {result}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
