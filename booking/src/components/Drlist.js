import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function Drlist(){
const [doctor,setDoctor]=useState([]);
const navigate= useNavigate()

function Listdoctor() {
    const token=localStorage.getItem("Token");
    axios
    .get("http://127.0.0.1:8000/user/doctor",{
        headers:{
            Authorization:"Token "+token,
        },
    })
    .then((response)=>{
        setDoctor(response.data);
        console.log(response.data);
    })
    .catch((error)=>{
        console.error("Error fetching list:",error);
    });
}



useEffect(()=>{
    Listdoctor();
},[]);


  // const handleBookNow = () => {

  //   navigate(`/appointment/${doctor.id}`);
  // };


  return (
    <div className="container py-5">
      {/* Search Bar */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search doctors..."
        />
      </div>

      {/* Doctor Cards */}
      <div className="row">
        {doctor.map((doctor) => (
          <div className="col-md-4 mb-4" key={doctor.id}>
            <div className="card shadow-sm h-100">
             <img
  src={`http://localhost:8000${doctor.image}`}
  className="card-img-top"
  alt={doctor.name}
/>
              <div className="card-body text-center">
                <h5 className="card-title">
                  <Link
                    to={`/drdetail/${doctor.id}`}
                    className="text-decoration-none"
                  >
                    {doctor.name}
                  </Link>
                </h5>
                <p className="text-muted">{doctor.speciality}</p>
            

                <button  className="btn btn-primary"  onClick={() => navigate(`/appointment/${doctor.id}`)}>
      Book Now </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination UI (no logic) */}
      <nav aria-label="Doctor list pages">
        <ul className="pagination justify-content-center mt-4">
          <li className="page-item disabled">
            <button className="page-link">Previous</button>
          </li>
          <li className="page-item active">
            <button className="page-link">1</button>
          </li>
          <li className="page-item">
            <button className="page-link">2</button>
          </li>
          <li className="page-item">
            <button className="page-link">3</button>
          </li>
          <li className="page-item">
            <button className="page-link">Next</button>
          </li>
        </ul>
      </nav>
    </div>
  );
}

   

export default Drlist