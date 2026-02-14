import React from "react";
import { Link } from "react-router-dom";

export default function PageNotFound() {
  return (
    <div style={styles.container}>
      <h1 style={styles.code}>404</h1>
      <h2 style={styles.title}>Page Not Found</h2>
      <p style={styles.text}>
        Sorry, the page you are looking for does not exist.
      </p>
      <Link to="/" style={styles.button}>Go to Home</Link>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f8fafc",
  },
  code: {
    fontSize: "80px",
    margin: 0,
    color: "#ef4444",
  },
  title: {
    fontSize: "28px",
    margin: "10px 0",
  },
  text: {
    fontSize: "16px",
    marginBottom: "20px",
    color: "#475569",
  },
  button: {
    textDecoration: "none",
    padding: "10px 20px",
    backgroundColor: "#2563eb",
    color: "white",
    borderRadius: "6px",
    fontWeight: "bold",
  },
};