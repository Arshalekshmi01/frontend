import React from 'react';
import { useState, useEffect } from "react";
import axios from 'axios';


function Updatepassword(){

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Optional: check if user is logged in
  useEffect(() => {
    const token = localStorage.getItem("Token");
    if (!token) {
      alert("Please login to change your password.");
      window.location.href = "/login";
    }
  }, []);

  const handleChangePassword = async () => {
    const token = localStorage.getItem("Token");

    if (!currentPassword || !newPassword) {
      alert("Please fill in both fields.");
      return;
    }

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/user/updatepassword",
        {
          password: currentPassword,
          new_password: newPassword,
        },
        {
          headers: {
            Authorization: "Token " + token,
          },
        }
      );

      alert("Password updated successfully!");
      console.log(response.data);

      // Clear input fields
      setCurrentPassword("");
      setNewPassword("");
      
    } catch (error) {
      console.error("Error updating password:", error);
      alert("Failed to update password. Check your old password or try again.");
    }
  };



    return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-lg p-4">
            {/* Heading */}
            <h3 className="text-center mb-4">Create New Password</h3>

            {/* Current Password */}
            <div className="mb-3">
              <label className="form-label">Current Password</label>
              <input type="password" className="form-control" placeholder="Enter current password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)}/>
            </div>

            {/* New Password */}
            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input type="password" className="form-control" placeholder="Enter new password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            </div>

            {/* Change Password Button */}
            <div className="d-grid">
              <button className="btn btn-primary" onClick={handleChangePassword}>Change Password</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Updatepassword