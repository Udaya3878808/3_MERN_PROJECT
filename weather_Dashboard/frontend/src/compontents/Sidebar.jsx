import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";

const Sidebar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout(); 
      navigate("/auth");
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <aside className="w-60 bg-gray-700 p-2 min-h-screen">
      <h1 className="p-8 font-bold text-white text-2xl">Weather App</h1>
      <ul className="space-y-4 text-white text-xl font-semibold">
        <li>
          <Link
            to="/dashboard"
            className="block p-2 rounded hover:bg-gray-700 hover:text-blue-400 transition"
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            to="/city"
            className="block p-2 rounded hover:bg-gray-700 hover:text-blue-400 transition"
          >
            Weather Search
          </Link>
        </li>
        <li>
          <Link
            to="/view"
            className="block p-2 rounded hover:bg-gray-700 hover:text-blue-400 transition"
          >
            Search History
          </Link>
        </li>
        <li
          onClick={handleLogout}
          className="block p-2 rounded hover:bg-gray-700 hover:text-blue-400 transition"
        >
          logout
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
