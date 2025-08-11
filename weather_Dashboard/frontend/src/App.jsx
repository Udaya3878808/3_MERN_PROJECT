import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import AuthPage from "./pages/AuthPage";
import Navbar from "./compontents/Navbar";
import Sidebar from "./compontents/Sidebar";
import Dashboard from "./pages/Dashboard";
import SearchHistory from "./pages/SearchHistory";
import SearchCity from "./pages/SearchCity";
import ProtectedRoute from "./compontents/ProtectedRoute";
import { Toaster } from "react-hot-toast";
import Login from "./pages/login"

const AppLayout = () => {
  const location = useLocation();
  const isDashboard = location.pathname === "/dashboard";

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <div
          className={`${isDashboard ? "p-0" : "p-6"} flex-1 overflow-y-auto`}
        >
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/view"
              element={
                <ProtectedRoute>
                  <SearchHistory />
                </ProtectedRoute>
              }
            />
            <Route
              path="/city"
              element={
                <ProtectedRoute>
                  <SearchCity />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <>
      <Router>
        <Toaster position="top-right" reverseOrder={false} />
        <AppLayout />
      </Router>
    </>
  );
};

export default App;
