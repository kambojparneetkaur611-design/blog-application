import React from "react";
import { Link } from "react-router-dom";
import UserContext from "../UserContext";

export default function Navbar() {
const{user,logout} = React.useContext(UserContext);
  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 25px",
      background: "#1e40af",
      color: "white",
      fontFamily: "Arial",
    },
    logo: {
      fontSize: 20,
      fontWeight: "bold",
    },
    menu: {
      display: "flex",
      gap: "20px",
    },
    link: {
      color: "white",
      textDecoration: "none",
      fontSize: 16,
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>MyStore</div>

      <div style={styles.menu}>
        <Link style={styles.link} to="/">Home</Link>

     {
      user 
      &&
          <Link style={styles.link} to="/Dashboard">Dashboard</Link>
     }

        {/* <Link style={styles.link} to="/products">Products</Link> */}
        {
          user?
          <button onClick={()=>{
            logout();
            localStorage.removeItem("userdata")
          }}>
          logout

          </button>
:<Link style={styles.link} to="/login">Login</Link>
        }
        <Link style={styles.link} to="/register">Register</Link>
      </div>
    </nav>
  );
}
