import React from "react";
import banner from "../assets/banner5.jpg";
import { useNavigate } from "react-router-dom";
import weather from "../assets/dash.avif";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full m-0 p-0">
      <div className="relative w-full">
        <img className="w-full h-64 object-cover" src={banner} alt="banner" />

        <div className="absolute top-0 left-10 h-full flex flex-col justify-center items-start text-gray-800">
          <h1 className="text-5xl font-bold mb-4">OpenWeather</h1>
          <p className="text-2xl font-medium mb-1">
            Weather Forecasts, nowcasts and
          </p>
          <p className="text-2xl font-medium">
            history in a fast and elegant Way
          </p>
        </div>
      </div>

      <div className="text-center px-8 py-8">
        <p className="text-xl font-semibold mb-2">
          Discover accurate, real-time weather forecasts for any city worldwide.
        </p>
        <p className="text-xl font-semibold mb-2">
          Track your past weather searches to stay informed and prepared.
        </p>
        <p className="text-xl font-semibold">
          Start exploring your weather journey below.
        </p>
      </div>

       <div className=" flex justify-center mt-4 space-x-4">
          <button
            onClick={() => navigate("/city")}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Search City
          </button>
          <button
            onClick={() => navigate("/view")}
            className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
          >
            View History
          </button>
        </div>
      <hr className="my-6 border-t border-gray-300" />
      <div className="flex flex-row justify-center items-center gap-10 px-10 py-12 flex-wrap">
        <div className="max-w-xl">
          <p className="text-xl font-semibold mb-2">
            Access trusted weather data to plan your day with precision and
            clarity.
          </p>
          <p className="text-xl font-semibold mb-2">
            Whether you're traveling, working, or relaxing — stay informed
            effortlessly.
          </p>
          <p className="text-xl font-semibold">
            Your weather companion is just a click away.
          </p>
        </div>

        <div className="w-80 h-auto">
          <img
            src={weather}
            alt="weather"
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>
      </div>

      <div className="text-center pb-10 px-4">
        <p className="text-sm text-gray-600 italic">
          Powered by OpenWeather — Your reliable source for weather insights.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
