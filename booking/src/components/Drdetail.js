import React from 'react';
import { useState,useEffect } from 'react';
import  axios  from 'axios';
import { useParams } from 'react-router-dom';
import { useNavigate } from "react-router-dom";

function Drdetail(){
    var { id } = useParams();
    console.log("Received Id from params:", id);
const [drdetail,setDrdetail]=useState([]);
const navigate= useNavigate()

useEffect(()=>{
    console.log(id);
    const token=localStorage.getItem("Token");
    axios.get(`http://127.0.0.1:8000/user/drdetail/${id}`, {
        headers: {
            Authorization: "Token " + token,
        },
    })
    .then((response) => {
        setDrdetail(response.data);
        console.log(response.data);
    })
    .catch((error)=>{
        console.error("Error fetching detail:",error);
    });

    
}, [id]);
      


  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg p-3 text-center">
            {/* Doctor Image */}
            <img
                src={`http://localhost:8000${drdetail.image}`}
              alt={drdetail.name}
              className="rounded-circle mx-auto"
              style={{ width: "200px", height: "200px", objectFit: "cover" }}
            />

            {/* Doctor Info */}
            <div className="card-body">
              <h3 className="card-title">{drdetail.name}</h3>
              <p className="text-muted mb-1">
                <strong>Department:</strong> {drdetail.department}
              </p>
              <p className="mb-1">
                <strong>Experience:</strong> {drdetail.experience}
              </p>
              <p className="mb-3">
                <strong>Speciality:</strong> {drdetail.speciality}
              </p>
<p>docid:{drdetail.id}</p>
              {/* Book Now Button */}
              
            </div>
            <div><button className="btn btn-primary" onClick={() => navigate(`/appointment/${drdetail.id}`)}>
      Book Now </button></div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Drdetail