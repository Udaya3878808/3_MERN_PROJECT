import React, { useEffect, useState } from "react";
import { CityFromHistory, SearchHistory, deleteHistory } from "../API/Weather";

const WeatherHistory = () => {
  const [city, setCity] = useState("");
  const [history, setHistory] = useState([]);
  const [isSearched, setIsSearched] = useState(false);

  useEffect(() => {
    loadFullHistory();
  }, []);

  const loadFullHistory = async () => {
    try {
      const res = await SearchHistory();
      setHistory(res.data); 
      setIsSearched(false);
    } catch {
      alert("Failed to load weather history.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteHistory(id);
      setHistory((prev) => prev.filter((item) => item._id !== id));
    } catch {
      alert("History not deleted");
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    try {
      const res = await CityFromHistory(city);
      setHistory(res.data);
      setIsSearched(true);
      setCity("");
    } catch {
      alert("City not found in history.");
      setHistory([]);
      setIsSearched(true);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Weather History</h2>

      <form onSubmit={handleSearch} className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Search city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 px-3 py-2 border rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Search
        </button>
      </form>

      {isSearched && (
        <button
          onClick={loadFullHistory}
          className="mb-4 px-4 py-2 bg-gray-700 text-white rounded"
        >
          Show All History
        </button>
      )}

      {!history.length && isSearched && (
        <p className="text-red-500">No matching city found.</p>
      )}
      {!history.length && !isSearched && (
        <p className="text-gray-500">No weather history available yet.</p>
      )}

      {history.map((item) => (
        <div
          key={item._id}
          className="flex justify-between items-center p-4 mb-3 border rounded shadow"
        >
          <div>
            <h3 className="font-bold text-lg">{item.city}</h3>
            <p>
              <strong>Searched At:</strong>{" "}
              {item.searchedAt
                ? new Date(item.searchedAt).toLocaleString()
                : "Unknown"}
            </p>
          </div>
          <button
            className="ml-4 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            onClick={() => handleDelete(item._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default WeatherHistory;
