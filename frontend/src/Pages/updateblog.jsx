 
import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
function updateblog() {
  const {state} = useLocation();
  console.log(state);
  const navigate = useNavigate();
  const [blog, setBlog] = useState({
    title:  state.title,
    author: state.author,
    content: state.content,
  });
  const [imgUrl, setImgUrl] = useState(null);
  const [preview, setPreview] = useState(state.imgUrl || null);
  const handleChange = (e) => {
    setBlog({
      ...blog,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: "Bearer " + token, "Content-Type": "multipart/form-data" }; // space after Bearer

      const formData = new FormData();
      formData.append('title', blog.title);
      formData.append('author', blog.author);
      formData.append('content', blog.content);
      if (imgUrl) {
        formData.append('imgUrl', imgUrl);
      }

      await axios.put("http://localhost:8000/blog/"+state._id, formData, { headers });

      toast.success("Blog updated");

      setBlog({
        title: "",
        author: "",
        content: "",
      });
      setImgUrl(null);
      setPreview(null);

      navigate("/"); // go to home page after creation
    }
    catch (error){
      // console.error(error);
      toast.error("Failed to update blog");
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>update Blog</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="title"
          placeholder="Blog Title"
          value={blog.title}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="text"
          name="author"
          placeholder="Author Name"
          value={blog.author}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="text"
          name="imgUrl"
          placeholder="Image URL"
          value={blog.imgUrl}
          onChange={handleChange}
          style={styles.input}
        />
        {
          blog.imgUrl && <img src={blog.imgUrl} alt="Blog" style={{width:"100%",height:"200px",objectFit:"cover",marginBottom:"10px"}} />
        }
        
        <textarea
          name="content"
          placeholder="Blog Content"
          value={blog.content}
          onChange={handleChange}
          style={styles.textarea}
          required
        />
        <button type="submit" style={styles.button}>
          update Blog
        </button>
      </form>
    </div>
  );
}
const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    backgroundColor: "#f5f5f5",
  },
  
  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "4px",
    border: "1px solid #aaa",
  },

  textarea: {
    padding: "10px",
    fontSize: "16px",
    minHeight: "120px",
    borderRadius: "4px",
    border: "1px solid #aaa",
  },

  button: {
    padding: "10px",
    fontSize: "16px",
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
export default updateblog;