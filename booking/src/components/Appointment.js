import React from 'react';
import { useState } from "react";
import axios from 'axios';
import { useParams } from 'react-router-dom';

function Appointment(){
    var[date,setdate]=useState('');
    var { docid } = useParams();
    console.log("Received Id from params:", docid);


      const handleBookAppointment = async (docid) => {
        const token=localStorage.getItem("Token");
        
          

    try {
      const response = await axios.post(`http://127.0.0.1:8000/user/appointment`, 
        {
          date: date,
          doctor:docid

        }, 
        {
          headers: {
            Authorization: "Token " + token,
          }
        }
      );

      alert("Appointment booked successfully!");
      console.log(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to book appointment.");
    }
  };




    return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-lg p-4">
            <h3 className="text-center mb-4">Book Appointment</h3>

            {/* Appointment Date */}
            <div className="mb-3">
              <label className="form-label">Appointment Date</label>
              <input type="date" className="form-control"
              value={date}
                        onInput={(event)=>setdate(event.target.value)} />
            </div>

            {/* Appointment Time */}
            {/* <div className="mb-3">
              <label className="form-label">Appointment Time</label>
              <input type="time" className="form-control" />
            </div> */}

            {/* Book Button */}
            <div className="d-grid">
              <button className="btn btn-primary" onClick={() => handleBookAppointment(docid)}>Book Appointment</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Appointment