import React, { useState } from "react";
import { useApp } from "../context/AuthContext";

const ManualResetPassword = () => {
  const [form, setForm] = useState({ oldPassword: "", newPassword: "" });
  const { token, changePassword } = useApp();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.oldPassword || !form.newPassword) {
      return alert("Please enter your details");
    }
    await changePassword({
      token,
      formData: form,
    });
    setForm({ oldPassword: "", newPassword: "" });
  };

  return (
    <div className="min-h-screen flex justify-center items-start pt-40 bg-gray-100 dark:bg-gray-800">
      <div className="w-[380px] p-12 bg-white dark:bg-gray-900 shadow-md rounded">
        <h2 className="text-center font-bold mb-4 text-gray-800 dark:text-white">
          Change Password
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="Old Password"
            value={form.oldPassword}
            onChange={(e) => setForm({ ...form, oldPassword: e.target.value })}
            className="w-full px-4 py-2 border rounded dark:bg-gray-800 dark:text-white"
          />
          <input
            type="password"
            placeholder="New Password"
            value={form.newPassword}
            onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
            className="w-full px-4 py-2 border rounded dark:bg-gray-800 dark:text-white"
          />
          <button className="w-full bg-blue-600 py-3 mt-3 text-white rounded hover:bg-blue-700 transition">
            Change Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ManualResetPassword;
