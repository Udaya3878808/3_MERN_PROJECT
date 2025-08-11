import React, { useState, useEffect } from "react";
import { loginUser } from "../API/Auth";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";

const Login = ({ onSwitch }) => {
  const [form, setForm] = useState({ userName: "", password: "" });
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await loginUser(form);
      toast.success("Login successful!", {
        style: {
          border: "1px solid #4ade80",
          padding: "12px 16px",
          color: "#065f46",
          background: "#d1fae5",
          fontWeight: "bold",
          borderRadius: "8px",
        },
        icon: "✅",
      });
      await refreshUser();
      navigate("/dashboard");
    } catch (err) {
      toast.error("Invalid credentials or server error.", {
        style: {
          border: "1px solid #f87171",
          padding: "12px 16px",
          color: "white",
          background: "#f87171",
          fontWeight: "bold",
          borderRadius: "8px",
        },
        icon: "❌",
      });
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-start pt-20 bg-gray-100 dark:bg-gray-800">
      <div className="max-w-sm  mt-8 p-4 bg-white dark:bg-gray-900 shadow-md rounded">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">
          Login
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={form.userName}
            onChange={(e) => setForm({ ...form, userName: e.target.value })}
            className="w-full px-4 py-2 border rounded dark:bg-gray-800 dark:text-white"
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full px-4 py-2 border rounded dark:bg-gray-800 dark:text-white"
          />
          <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-gray-600 dark:text-gray-300">
          Don’t have an account?{" "}
          <button className="text-blue-600 hover:underline" onClick={onSwitch}>
            Register
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
