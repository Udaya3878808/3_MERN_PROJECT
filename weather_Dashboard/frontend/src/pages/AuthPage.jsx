import React, { useState } from "react";
import Login from "../pages/login";
import Register from "../pages/register";
import weather from "../assets/weather.jpg";

const AuthPage = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Left Side Image */}
      <div className="w-1/2 hidden md:flex justify-center items-center bg-blue-100">
        <img src={weather} alt="auth" className="object-cover h-full w-full" />
      </div>

      {/* Right Side Form */}
      <div className="w-full md:w-1/2 flex justify-center items-start pt-20">
        {showLogin ? (
          <Login onSwitch={() => setShowLogin(false)} />
        ) : (
          <Register onSwitch={() => setShowLogin(true)} />
        )}
      </div>
    </div>
  );
};

export default AuthPage;
