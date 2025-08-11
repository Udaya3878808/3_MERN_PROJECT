import React, { useState } from "react";
import { useApp } from "../context/AuthContext";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const { forgotPasswordUser } = useApp();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      return alert("Please enter your email");
    }

    await forgotPasswordUser({ email });
    setEmail("");
  };
  return (
    <div className="min-h-screen flex justify-center items-start pt-44 bg-gray-100 dark:bg-gray-800">
      <div className="w-[380px] p-12 bg-white dark:bg-gray-900 shadow-md rounded">
        <h2 className="text-center font-bold mb-4 text-gray-800 dark:text-white">
          Forgot Password
        </h2>
        <form onSubmit={handleSubmit}>
          <label className="block text-gray-700 dark:text-gray-200 mb-1">
            Email
          </label>
          <input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded dark:bg-gray-800 dark:text-white"
          />
          <button className="w-full bg-blue-600 py-3 mt-3 text-white rounded cursor-pointer hover:bg-blue-700 transition">
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
