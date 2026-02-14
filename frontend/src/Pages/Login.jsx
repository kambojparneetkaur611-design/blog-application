import axios from "axios";
import React, { useState } from "react";
import {useNavigate} from "react-router-dom"
import { toast } from "react-toastify";
import { useContext } from "react";
import UserContext from "../UserContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  let {login} =useContext(UserContext);
 const naviagte = useNavigate();
  const containerStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #11998e, #38ef7d)",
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
    background: "#11998e",
    color: "white",
    border: "none",
    borderRadius: "5px",
    fontWeight: "bold",
    cursor: "pointer",
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8000/user/login',{email,password})
    .then(response=>{
     toast.success("login  successful")
     console.log(response);
     login(response.data);
     localStorage.setItem('token',response.data.token);
   localStorage.setItem('userdata',JSON.stringify(response.data.user));
     naviagte('/');
    })
    // .catch(error=>{
    //   toast.error(error.response.data.message ||"login failed");
    // })
   .catch((error) => {
  const message =
    error.response?.data?.message || "Login failed";
  toast.error(message);
});

    // console.log("Email:", email);
    // console.log("Password:", password);
    // alert("Login Successful!");
  };

  return (
    <div style={containerStyle}>
      <form style={cardStyle} onSubmit={handleSubmit}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Login
        </h2>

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
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;