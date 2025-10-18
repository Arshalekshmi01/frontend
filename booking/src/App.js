import React from "react";
import Navbar from "./components/Navbar";
import { Outlet } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <>
      {/* Navbar visible on all pages */}
      <Navbar />

      {/* Main content area */}
      <div className="container-fluid p-0">
        <Outlet />
      </div>
    </>
  );
}

export default App;
