import React, { useState } from "react";
import { registerUser } from "../API/Auth";

const Register = ({ onSwitch }) => {
  const [form, setForm] = useState({ userName: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      alert("register successful!");
    } catch (err) {
      console.error("Register error:", err.response?.data || err.message);
      alert("Invalid credentials or server error.");
    }
  };
  return (
    <div className="min-h-screen flex justify-center items-start pt-28 bg-gray-100 dark:bg-gray-800">
      <div className="w-[380px] p-4 bg-white dark:bg-gray-900 shadow-md rounded">
        <h2 className="text-2xl font-bold mb-4 text-center text-gray-800 dark:text-white">
          Register
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="userName"
            value={form.userName}
            onChange={(e) => setForm({ ...form, userName: e.target.value })}
            className="w-full px-4 py-2 border rounded dark:bg-gray-800 dark:text-white"
          />
          <input
            type="password"
            placeholder="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full px-4 py-2 border rounded dark:bg-gray-800 dark:text-white"
          />
          <button className="w-full bg-blue-600 py-3 text-white rounded hover:bg-blue-700 transition">
            Register
          </button>
        </form>
        <p className="mt-4 text-center text-gray-600 dark:text-gray-300">
          Already have an account?{" "}
          <button className="text-blue-600 hover:underline" onClick={onSwitch}>
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
