
import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  // Handle logout (if you use token auth)
  const handleLogout = () => {
    localStorage.removeItem("Token"); // clear token
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        {/* Brand / Logo */}
        <Link className="navbar-brand fw-bold" to="/">
          🏥 Hospital Booking
        </Link>

        {/* Toggle for mobile view */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/signup">
                Signup
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/login">
                Login
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/drlist">
                Doctors
              </Link>
            </li>


             <li className="nav-item">
              <Link className="nav-link" to="/myappointments/1">
                Myappointments
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/updatepassword">
                Update Password
              </Link>
            </li>

            <li className="nav-item">
              <button
                onClick={handleLogout}
                className="btn btn-outline-light btn-sm ms-2"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
