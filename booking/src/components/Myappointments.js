import React, { useEffect, useState } from "react";
import axios from "axios";

function Myappointments() {
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [previousAppointments, setPreviousAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem("Token"); // auth token
        const response = await axios.get("http://127.0.0.1:8000/user/appoin", {
          headers: { Authorization: "Token " + token },
        });

        console.log("Appointments data:", response.data);

        setUpcomingAppointments(response.data.upcoming || []);
        setPreviousAppointments(response.data.previous || []);
      } catch (error) {
        console.error("Error fetching appointments:", error);
      }
    };

    fetchAppointments();
  }, []);

  // Helper to format date and time
  const formatDate = (isoString) => isoString.split("T")[0];
  const formatTime = (isoString) =>
    new Date(isoString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="container py-5">
      {/* Heading */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Appointments</h2>
        <select className="form-select w-auto">
          <option>Sort by Date</option>
          <option>Newest First</option>
          <option>Oldest First</option>
        </select>
      </div>

      {/* Upcoming Appointments */}
      <h4 className="mb-3">Upcoming Appointments</h4>
      <div className="table-responsive mb-5">
        <table className="table table-bordered table-striped align-middle">
          <thead className="table-primary">
            <tr>
              <th>Appointment No</th>
              <th>Date</th>
              <th>Time</th>
              <th>Doctor Name</th>
              <th>Department</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {upcomingAppointments.length > 0 ? (
              upcomingAppointments.map((appt) => (
                <tr key={appt.id}>
                  <td>{appt.id}</td>
                  <td>{formatDate(appt.date)}</td>
                  <td>{formatTime(appt.date)}</td>
                  <td>{appt.doctor?.name || "N/A"}</td>
                  <td>{appt.doctor?.department || "N/A"}</td>
                  <td>
                    <button className="btn btn-danger btn-sm">Cancel</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No upcoming appointments
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Previous Appointments */}
      <h4 className="mb-3">Previous Appointments</h4>
      <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle">
          <thead className="table-secondary">
            <tr>
              <th>Appointment No</th>
              <th>Date</th>
              <th>Time</th>
              <th>Doctor Name</th>
              <th>Department</th>
            </tr>
          </thead>
          <tbody>
  {previousAppointments.length > 0 ? (
    previousAppointments.map((appt) => (
      <tr key={appt.id}>
        <td>{appt.id}</td>
        <td>{formatDate(appt.date)}</td>
        <td>{formatTime(appt.date)}</td>
        <td>{appt.doctor?.name || "N/A"}</td>
        <td>{appt.doctor?.department || "N/A"}</td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="5" className="text-center">
        No previous appointments
      </td>
    </tr>
  )}
</tbody>

        </table>
      </div>
    </div>
  );
}

export default Myappointments;
