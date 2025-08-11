import React, { useState } from "react";
import Login from "../pages/Login";
import Register from "../pages/Register";
import auth from "../assets/reg.jpg";
const AuthPages = () => {
  const [showLogin, setShowLogin] = useState(true);
  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-1/2 hidden md:flex justify-center items-center p-4 bg-gray-100">
        <img
          src={auth}
          alt="auth"
          className="object-cover w-full h-full rounded"
        />
      </div>
      <div className="w-full md:w-1/2 flex justify-center items-start mt-0 pt-0">
        <div absolute top-10 w-full max-w-md px-4></div>
        {showLogin ? (
          <Login onSwitch={() => setShowLogin(false)} />
        ) : (
          <Register onSwitch={() => setShowLogin(true)} />
        )}
      </div>
    </div>
  );
};

export default AuthPages;
