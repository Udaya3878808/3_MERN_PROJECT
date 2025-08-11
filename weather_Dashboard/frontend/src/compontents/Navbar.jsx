import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import profile from "../assets/profile.avif";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { userName, setUserName } = useAuth();

  const getPageTitle = (pathname) => {
    switch (pathname) {
      case "/dashboard":
        return "Dashboard";
      case "/city":
        return "Weather Search";
      case "/view":
        return "Search History";
      case "/auth":
        return "Register / Login";
      default:
        return "Weather App";
    }
  };

  const handleRegisterClick = () => {
    navigate("/auth");
  };

  return (
    <nav className="bg-gray-600 p-4">
      <div className="flex justify-between items-center">
        <h1 className="text-white text-lg font-bold">
          {getPageTitle(location.pathname)}
        </h1>

        <div className="space-x-5">
          {userName ? (
            <div className="flex items-center space-x-3">
              <img
                src={profile}
                alt="profile"
                className="w-9 h-9 rounded-full object-cover"
              />
              <span className="text-white font-semibold">{userName}</span>
            </div>
          ) : (
            <button
              onClick={handleRegisterClick}
              className="font-bold text-white text-xl hover:underline"
            >
              Sign Up
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
