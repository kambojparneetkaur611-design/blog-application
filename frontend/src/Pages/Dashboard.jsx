import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

 function Dashboard() {
  const [blogs, setBlogs] = useState([]);

 let token = localStorage.getItem('token');
  let header ={
    Authorization:"Bearer "+token
  }
useEffect(() => {
  axios.get('http://localhost:8000/blog/myblogs',{headers:header,})
  .then((res)=>{
    setBlogs(res.data);
  }).catch((err)=>{
    console.log(err)
  })
},[])
const navigate = useNavigate();
const handleDelete = (id,publicId) => {
  axios.delete('http://localhost:8000/blog/'+id ,{headers:header,params:{publicId}})
  .then((res)=>{
    toast.success  ("Blog Deleted")
    const filteredBlogs = blogs.filter((blog) => blog._id !== id);  
    setBlogs(filteredBlogs);
  })
  .catch((err)=>{
    console.log(err)
  });
  };
  const handleupdate=()=>{  
    navigate('/updateblog');
  }
  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <h2>User Dashboard</h2>
        <Link to="/createblog" style={styles.createBtn}>Create Blog</Link>
      </header>

      {/* Blog Cards */}
      <div style={styles.grid}>
        {blogs.length > 0 ? (
          blogs.map((blog) => (
            <div key={blog._id} style={styles.card}>
              <h3>{blog.title}</h3>
              <p>{blog.description}</p>

              <div style={styles.actions}>
             <button
  onClick={() => navigate("/updateblog", { state: blog})}
  style={{ ...styles.btn, ...styles.updateBtn }}
>
  Update
</button>


<button
  onClick={() => handleDelete(blog._id, blog.image?.publicId)}
  style={{ ...styles.btn, ...styles.deleteBtn }}
>
  Delete
</button>



                {/* <button
                  onClick={() => handleDelete(blog._id,blog.image.publicId)}
                  style={{ ...styles.btn, ...styles.deleteBtn }}
                >
                  Delete
                </button> */}
              </div>
            </div>
          ))
        ) : (
          <p>No blogs found. Start by creating one!</p>
        )}
      </div>
    </div>
  );
}
const styles = {
  container: {
    padding: "50px",
    fontFamily: "Inter, sans-serif",
    background: "linear-gradient(135deg,#dbeafe,#f1f5f9)",
    minHeight: "100vh",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "50px",
  },

  createBtn: {
    textDecoration: "none",
    background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    color: "white",
    padding: "14px 26px",
    borderRadius: "12px",
    fontWeight: "600",
    letterSpacing: "0.5px",
    boxShadow: "0 10px 25px rgba(99,102,241,0.35)",
    transition: "0.3s",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "30px",
  },

  card: {
    background: "rgba(255,255,255,0.7)",
    backdropFilter: "blur(10px)",
    padding: "25px",
    borderRadius: "18px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
    transition: "0.35s",
  },

  actions: {
    marginTop: "20px",
    display: "flex",
    gap: "12px",
  },

  btn: {
    flex: 1,
    padding: "11px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    transition: "0.25s",
  },

  updateBtn: {
    background: "linear-gradient(135deg,#22c55e,#16a34a)",
    color: "white",
    boxShadow: "0 6px 18px rgba(34,197,94,0.35)",
  },

  deleteBtn: {
    background: "linear-gradient(135deg,#ef4444,#dc2626)",
    color: "white",
    boxShadow: "0 6px 18px rgba(239,68,68,0.35)",
  },
};

export default Dashboard;