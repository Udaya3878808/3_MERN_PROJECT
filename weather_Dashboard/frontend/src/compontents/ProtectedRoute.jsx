
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { userName } = useAuth();

  if (!userName) {
    return <Navigate to="/auth" />;
  }

  return children;
};

export default ProtectedRoute;
