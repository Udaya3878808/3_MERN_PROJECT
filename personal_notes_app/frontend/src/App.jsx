import React from "react";
import { useState } from "react";
import "./App.css";
import Home from "./pages/Home";

function App() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-red-500 bg-yellow-200 p-4">
        personal notes app
      </h1>
      <Home />
    </div>
  );
}

export default App;
