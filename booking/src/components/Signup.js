
import axios from "axios";
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

export default function Signup() {
    var[name,setname]=useState('');
    var [email, setEmail] = useState('');
    var [password, setPassword] = useState('');
    var [passwordConf, setPasswordConf] = useState('');
    var [gender, setgender] = useState('');
    var [dob, setdob] = useState('');
    var [address, setaddress] = useState('');
    
    var [errorMessage, setErrorMessage] = useState('');
    var navigate = useNavigate();


     function SignupUser(){
        if (password !== passwordConf){
            setErrorMessage("Password and confirm password is not same")
           return 
        }
        var user = {
            name: name,
            email: email,
            password: password,
            gender:gender,
            dob:dob,
            address:address,
           
        }


         axios.post('http://127.0.0.1:8000/user/signup',user).then(response=>{
            setErrorMessage('');
            navigate('/login');
        }).catch(error=>{
            if(error.response.data.errors){
                setErrorMessage(Object.values(error.response.data.errors).join(' '));
            }else{
                setErrorMessage('Failed to connect to api');
            }
        })
    }
    
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "48rem", borderRadius: "12px" }}>
        <div className="row g-0">
          <div className="col-md-8 pe-4">
            <h3 className="mb-4">Sign Up</h3>
            {errorMessage?<div className="alert alert-danger">{errorMessage}</div>:''}

            <form>
              {/* Username */}
              <div className="mb-3">
                <label className="form-label">Username</label>
                <input type="text" className="form-control" placeholder="Enter username"
                 value={name}
                        onInput={(event)=>setname(event.target.value)}
/>

                
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="you@example.com"
                 value={email}
                        onInput={(event)=>setEmail(event.target.value)}
/>

                
              </div>

              <div className="row">
                {/* Password */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" placeholder="Enter password"
                  value={password}
                        onInput={(event)=>setPassword(event.target.value)}
                  />



                </div>

                {/* Confirm Password */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">Confirm Password</label>
                  <input type="password" className="form-control" placeholder="Confirm password"
                   value={passwordConf}
                        onInput={(event)=>setPasswordConf(event.target.value)}/>

                  
                </div>
              </div>

              <div className="row">
                {/* Gender */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">Gender</label>

                  <select className="form-select"  value={gender}
                        onInput={(event)=>setgender(event.target.value)}>

                  
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="others">Others</option>
                  </select>
                </div>

                {/* Date of Birth */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">Date of Birth</label>
                  <input type="date" className="form-control" 
                  value={dob}
                        onInput={(event)=>setdob(event.target.value)}/>
                </div>
              </div>

              {/* Address */}
              <div className="mb-3">
                <label className="form-label">Address</label>
                <textarea className="form-control" rows="2" placeholder="Enter address" value={address}
                        onInput={(event)=>setaddress(event.target.value)}>

                  </textarea>
              </div>

             
              {/* Signup Button */}
              <div className="d-grid">
                <button type="button" onClick={SignupUser} className="btn btn-primary">
                  Sign Up
                </button>
              </div>
            </form>
          </div>

          {/* Right column: optional info / login button */}
          <div className="col-md-4 d-flex flex-column justify-content-center align-items-center bg-light rounded-end p-3">
            <h6 className="mb-3 text-center">Already have an account?</h6>
            <button type="button" className="btn btn-outline-primary w-100 mb-3">Login</button>
            <p className="small text-muted text-center">
              By signing up you agree to our <u>Terms</u> and <u>Privacy</u>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}