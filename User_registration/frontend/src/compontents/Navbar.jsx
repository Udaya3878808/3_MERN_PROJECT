import React, { useState } from "react";
import { useApp } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import profile from "../assets/profile.avif";

const Navbar = () => {
  const { token, user, removeToken } = useApp();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    removeToken();
    navigate("/auth");
  };

  const handleChangePassword = () => {
    navigate("/change-password");
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <nav className="bg-gray-600 dark:bg-gray-900 p-4 shadow flex justify-between items-center">
      <h1 className="text-xl font-bold text-white dark:text-white">
        Auth Registration
      </h1>

      {token ? (
        <div className="relative flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <img
              src={profile}
              alt="profile"
              className="w-9 h-9 rounded-full object-cover"
            />
            <span className="font-semibold text-white dark:text-white">
              {user?.userName}
            </span>
          </div>

          <button
            onClick={toggleDropdown}
            className="bg-gray-200 px-4 py-2 rounded text-gray-800 dark:bg-gray-700 dark:text-white"
          >
            Profile ▾
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-12 bg-white dark:bg-gray-800 border rounded shadow w-48">
              <button
                onClick={handleChangePassword}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Change Password
              </button>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-red-500"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      ) : (
        <button
          onClick={() => navigate("/auth")}
          className="text-white text-xl font-bold hover:underline"
        >
          Sign Up
        </button>
      )}
    </nav>
  );
};

export default Navbar;
