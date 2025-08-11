import React from "react";
import { createContext, useState, useContext, useEffect } from "react";
import { getProfile, logoutUser } from "../API/Auth";
import { toast } from "react-hot-toast";
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    refreshUser();
  }, []);

  const refreshUser = async () => {
    try {
      const res = await getProfile();
      setUserName(res.data.userName);
    } catch {
      setUserName("");
    }
  };

  const logout = async () => {
    try {
      await logoutUser();
      setUserName("");
      toast.success("Logged out!", {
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
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  return (
    <AuthContext.Provider value={{ userName, refreshUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
