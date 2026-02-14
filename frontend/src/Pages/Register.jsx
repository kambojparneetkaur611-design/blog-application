import React, { useState } from "react";
import axios from "axios";
import {toast} from "react-toastify";
import {useNavigate} from "react-router-dom"
function Register() {
  const [name,setName] = useState("")
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const naviagte = useNavigate();

  const containerStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #6a11cb, #2575fc)",
  };

  const cardStyle = {
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    width: "320px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "8px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    outline: "none",
  };

  const buttonStyle = {
    width: "100%",
    padding: "10px",
    background: "#2575fc",
    color: "white",
    border: "none",
    borderRadius: "5px",
    fontWeight: "bold",
    cursor: "pointer",
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8000/user/register',{name,email,password})
    .then(response=>{
     toast.success ("registration successful")
     console.log(response);
    // console.log(response)
     naviagte('/login');
    })
    .catch(error=>{
      toast.error("registration failed");
      console.log(error)
    })
   
    
  };

  return (
    <div style={containerStyle}>
      <form style={cardStyle} onSubmit={handleSubmit}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Register
        </h2>

<label>Name</label>
        <input
          type="name"
          placeholder="Enter your name"
          style={inputStyle}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          style={inputStyle}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          style={inputStyle}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" style={buttonStyle}>
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
