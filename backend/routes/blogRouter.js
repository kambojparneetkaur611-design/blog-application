// creating routes for blog operations
const express = require("express");
const multer = require("multer");

const path = require("path");

const { 
    createBlog, 
    getAllBlog, 
    getBlogById, 
    updateBlog, 
    deleteBlog,
    getMyBlogs } = require("../controller/blogController");
const checkLogin = require("../middleware/checkLogin");
const blogrouter = express.Router();                                                                                                        

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueprefix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueprefix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

blogrouter.post("/add", checkLogin, upload.single('imgUrl'), createBlog);
blogrouter.get("/", getAllBlog);
blogrouter.get("/myblogs", checkLogin, getMyBlogs);
blogrouter.get("/:id", checkLogin, getBlogById);
blogrouter.put("/:id", checkLogin, upload.single('imgUrl'), updateBlog);
blogrouter.delete("/:id", checkLogin, deleteBlog);      

module.exports = blogrouter;
