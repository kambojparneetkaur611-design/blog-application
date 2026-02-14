import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useContext } from "react";
import UserContext from "../UserContext";

function HomePage() {
  const [blogs, setBlogs] = useState([]);
  const { user } = useContext(UserContext);

  useEffect(() => {
    axios.get("http://localhost:8000/blog")
      .then((res) => {
        setBlogs(res.data);
      })
      .catch((error) => {
        console.error("axios Error:", error);
      });
  }, []);

  return (
    <div style={styles.container}>
      {
      /* Header */}
      {/* ><header style={styles.header}>
        <h1 style={styles.logo}>MyBlog</h1>
        <nav>
          <Link to="/" style={styles.navLink}>Home</Link>
          <Link to="/create" style={styles.navLink}>Create Post</Link>
          <Link to="/login" style={styles.navLink}>Login</Link>
        </nav>
      </header */}

      {/* Hero Section */}
      <section style={styles.hero}>
        <h2 style={styles.heroTitle}>Welcome to MyBlog</h2>
        <p style={styles.heroText}>
          Read, write, and share amazing blogs with the world.
        </p>
        <Link to="/create" style={styles.heroButton}>Start Writing</Link>
      </section>

      {/* Blogs */}
      <section style={styles.blogSection}>
        <h2>Latest Posts</h2>
        <div style={styles.blogGrid}>
          {blogs.length === 0 ? (
            <p>No blogs found</p>
          ) : (
            blogs.map((blog) => (
              <div style={styles.blogCard} key={blog._id}>
                <img src={blog.image && blog.image.Url||"https://bkacontent.com/wp-content/uploads/2016/06/Depositphotos_31146757_l-2015.jpg"} alt={blog.title} style={{ width: "100%", height: "auto" }} />
                <h3>{blog.title}</h3>
                <p>{blog.content.substring(0, 100)}...</p>
                <Link
                  to={`/post/${blog._id}`}
                  style={styles.readMore}
                >
                  Read More
                </Link>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2025 MyBlog. All rights reserved.</p>
      </footer>
    </div>
  );
}
const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    color: "#333",
  },

  /* Header */
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#1f2933",
  },
  logo: {
    color: "#fff",
    margin: 0,
    fontSize: "26px",
    fontWeight: "bold",
  },
  navLink: {
    marginLeft: "20px",
    color: "#fff",
    textDecoration: "none",
    fontSize: "16px",
  },

  /* Hero Section */
  hero: {
    textAlign: "center",
    padding: "60px 20px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "#fff",
  },
  heroTitle: {
    fontSize: "36px",
    marginBottom: "10px",
  },
  heroText: {
    fontSize: "18px",
    marginBottom: "20px",
  },
  heroButton: {
    padding: "12px 25px",
    backgroundColor: "#fff",
    color: "#764ba2",
    textDecoration: "none",
    borderRadius: "6px",
    fontWeight: "bold",
  },

  /* Blog Section */
  blogSection: {
    padding: "40px",
  },
  blogGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  blogCard: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "15px",
    backgroundColor: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  readMore: {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "bold",
  },
  footer: {
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#f8f9fa",
    color: "#6c757d",
  },
}
export default HomePage;








