import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "../context/AuthContext";

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const { token } = useParams();
  const { resetPasswordUser } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newPassword) return alert("Enter new password");

    await resetPasswordUser({ newPassword, token });
    navigate("/auth");
  };
  return (
    <div>
      <div className="min-h-screen flex justify-center items-start pt-44 bg-gray-100 dark:bg-gray-800">
        <div className="w-[380px] p-12 bg-white dark:bg-gray-900 shadow-md rounded">
          <h2 className="text-center font-bold mb-4 text-gray-800 dark:text-white">
            Reset Password
          </h2>
          <form onSubmit={handleSubmit}>
            <label className="block text-gray-700 dark:text-gray-200 mb-1">
              Reset Password
            </label>
            <input
              placeholder="NewPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded dark:bg-gray-800 dark:text-white"
            />
            <button className="w-full bg-blue-600 py-3 mt-3 text-white rounded cursor-pointer hover:bg-blue-700 transition">
              Reset Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
