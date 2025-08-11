import React, { useState } from "react";
import { weatherSearch } from "../API/Weather";

const SearchCity = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await weatherSearch(city);
      setWeather(res.data);
      console.log("API Response:", res.data);
    } catch (err) {
      alert("City not found or error fetching weather.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Search Weather</h2>
      <form onSubmit={handleSearch} className="space-y-4">
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full px-4 py-2 border rounded"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Search
        </button>
      </form>

      {weather &&(
        <div className="p-4 bg-gray-100 rounded shadow space-y-2">
          <h3 className="text-xl font-semibold">
            {weather.name}
          </h3>
          <p>
            <strong>Temperature:</strong> {weather.main.temp} °C
          </p>
          <p>
            <strong>Feels Like:</strong> {weather.main.feels_like} °C
          </p>
          <p>
            <strong>Humidity:</strong> {weather.main.humidity}%
          </p>
          <p>
            <strong>Weather:</strong> {weather.weather[0].main} -{" "}
            {weather.weather[0].description}
          </p>
          <p>
            <strong>Wind Speed:</strong> {weather.wind.speed} m/s
          </p>
          <p>
            <strong>Pressure:</strong> {weather.main.pressure} hPa
          </p>
          <p>
            <strong>Visibility:</strong> {weather.visibility} meters
          </p>
        </div>
      )}
      
    </div>
  );
};

export default SearchCity;
