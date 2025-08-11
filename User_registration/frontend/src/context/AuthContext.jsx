import React, { useEffect } from "react";
import { createContext, useContext, useState } from "react";
import {
  loginAPI,
  registerAPI,
  forgotPasswordAPI,
  resetPasswordAPI,
  userProfile,
  manualResetPasswordAPI,
} from "../API/api.js";
import { toast } from "react-toastify";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);

  const saveToken = (newToken) => {
    try {
      setToken(newToken);
      localStorage.setItem("token", newToken);
    } catch (error) {
      console.error("Failed to save token", error);
    }
  };

  const removeToken = () => {
    try {
      setToken("");
      localStorage.removeItem("token");
    } catch (error) {
      console.log("Failed to remove Token", error);
    }
  };

  const loginUser = async (formData, navigate) => {
    try {
      const res = await loginAPI(formData);
      const token = res.data.token;
      saveToken(token);

      const userRes = await userProfile(token);
      setUser(userRes.data.user);

      toast.success("Login successful");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.error || "Login failed");
    }
  };
  const registerUser = async (formData) => {
    try {
      const res = await registerAPI(formData);
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error.response?.data?.error || "Register failed");
    }
  };

  const forgotPasswordUser = async (formData) => {
    try {
      const res = await forgotPasswordAPI(formData);
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to send email");
    }
  };

  const resetPasswordUser = async ({ token, newPassword }) => {
    try {
      const res = await resetPasswordAPI(token, { newPassword });
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error.response?.data?.error || "Reset failed");
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      if (token && !user) {
        try {
          const res = await userProfile(token);
          setUser(res.data.user);
        } catch (error) {
          console.error("Failed to fetch user profile:", error);
          removeToken();
        }
      }
    };

    fetchProfile();
  }, [token]);

  const changePassword = async ({ token, formData }) => {
    try {
      const res = await manualResetPasswordAPI(formData, token);
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error.response?.data?.error || " change failed");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        saveToken,
        removeToken,
        loginUser,
        registerUser,
        forgotPasswordUser,
        resetPasswordUser,
        user,
        setUser,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useApp = () => useContext(AuthContext);
