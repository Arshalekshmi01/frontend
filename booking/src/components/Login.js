import React from 'react';
import { useState } from 'react';
import  axios  from 'axios';
import { useNavigate } from 'react-router-dom';



function Login(){

    var [email, setEmail] = useState('');
    var [password, setPassword] = useState('');
    var [errorMessage, setErrorMessage] = useState('');
   var navigate = useNavigate();


       function attemptLogin() {
      axios.post('http://127.0.0.1:8000/user/login',{
            email:email,
            password:password
        }).then(response=>{
            setErrorMessage('')
            console.log(response.data.token)
            localStorage.setItem('Token',response.data.token)
            navigate('/drlist')
        }).catch(error=>{
            if(error.response.data.errors){
                setErrorMessage(Object.values(error.response.data.errors).join(' '))
            }else if(error.response.data.message){
                setErrorMessage(error.response.data.message)
            }else{
                setErrorMessage('Failed to login user. Please contact admin')
            }
        })


    }


    return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>
        {errorMessage?<div className="alert alert-danger">{errorMessage}</div>:''}

        <form>
          {/* Email */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input type="email" placeholder="Enter your email" style={styles.input}
             value={email}
                        onInput={(event)=>setEmail(event.target.value)} />
          </div>

          {/* Password */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input type="password" placeholder="Enter your password" style={styles.input}
             value={password}
                        onInput={(event)=>setPassword(event.target.value)} />
          </div>

          
          {/* Button */}
          <button type="button" onClick={attemptLogin} style={styles.button}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f6fa",
  },
  card: {
    background: "#fff",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
    width: "350px",
  },
  title: {
    textAlign: "center",
    marginBottom: "1.5rem",
    color: "#333",
  },
  inputGroup: {
    marginBottom: "1rem",
  },
  label: {
    display: "block",
    marginBottom: "0.3rem",
    fontSize: "14px",
    color: "#555",
  },
  input: {
    width: "100%",
    padding: "0.6rem",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "0.7rem",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  }
};


export default Login