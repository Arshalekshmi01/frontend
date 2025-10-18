import React from "react";

function Home() {
  return (
    <div
      className="d-flex align-items-center justify-content-center text-center"
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://thumbs.dreamstime.com/b/hospital-building-modern-parking-lot-59693686.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="bg-dark bg-opacity-50 p-5 rounded shadow-lg">
        <h1 className="text-white mb-4">Welcome to Our Hospital Booking System</h1>
        <p className="text-light mb-4">
          Book appointments with your preferred doctors easily
        </p>
        <a href="/signup" className="btn btn-primary btn-lg me-2">
          Sign Up
        </a>
        <a href="/login" className="btn btn-outline-light btn-lg">
          Login
        </a>
      </div>
    </div>
  );
}

export default Home;
