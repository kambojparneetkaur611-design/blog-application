
// const Blog = require("../models/blogModels");
// const jwt = require("jsonwebtoken");
// cloudniary = require("../config/cloudinary");

// const createBlog = async (req, res) => {
//   try {

// let result =  await cloudniary.uploader.upload(req.file.path);
// // return console.log(result); 

//     const data = req.body;

//     if (req.file) {
//       data.imgUrl = `http://localhost:8000/uploads/${req.file.filename}`;
//     }

//     console.log(req.userId);
//     const newBlog = await Blog.create({...data,userId:req.userId,image:{url:result.url,publicId:result.public_id }});

//     await newBlog.save();

//     res.status(201).json(newBlog);
//   } catch (error) {
//     console.log(error);
//     res.status(401).json({ message: "Invalid or expired token" });
//   }
// };

// const getAllBlog = async (req, res) => {
//   try {
//     const blogs = await Blog.find().sort({ createdAt: -1 });
//     const updatedBlogs = blogs.map(blog => {
//       if (blog.imgUrl && blog.imgUrl.startsWith('/uploads/')) {
//         blog.imgUrl = `http://localhost:8000${blog.imgUrl}`;
//       }
//       return blog;
//     });
//     res.status(200).json(updatedBlogs);
//   } catch (error) {
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// // getMyBlogs = async (req, res) => {
// //   let blogs = await Blog.find({userId:req.userId});
// // res.send(blogs);
// // }
//  const getMyBlogs = async (req, res) => {
//   try {
//     const blogs = await Blog.find({ userId: req.userId });


//     res.status(200).send(blogs);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch blogs" });
//   }
// };


// const getBlogById = async (req, res) => {
//   try {
//     const blog = await Blog.findById(req.params.id);

//     if (!blog) {
//       return res.status(404).json({ message: "Blog not found" });
//     }

//     res.status(200).json(blog);
//   } catch (error) {
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// const updateBlog = async (req, res) => {
//   try {
//     const data = req.body;
//     if (req.file) {
//       data.imgUrl = `http://localhost:8000/uploads/${req.file.filename}`;
//     }

//     const blog = await Blog.findByIdAndUpdate(
//       req.params.id,
//       data,
//       { new: true }
//     );

//     if (!blog) {
//       return res.status(404).json({ message: "Blog not found" });
//     }

//     res.status(200).json(blog);
//   } catch (error) {
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// const deleteBlog = async (req, res) => {
//   await cloudniary.uploader.destroy(req.params.id);
//   let publicId = req.query.publicId;
//   console.log(publicId);
//   try {
//     const blog = await Blog.findByIdAndDelete(req.params.id);

//     if (!blog) {
//       return res.status(404).json({ message: "Blog not found" });
//     }

//     res.status(200).json({ message: "Blog deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// module.exports = {
//   createBlog,
//   getAllBlog,
//   getBlogById,
//   updateBlog,
//   deleteBlog,
//   getMyBlogs,
// };








const Blog = require("../models/blogModels");
const jwt = require("jsonwebtoken");
const cloudinary = require("../config/cloudinary");

/* ===================== CREATE BLOG ===================== */
const createBlog = async (req, res) => {
  try {
    let imageData = null;

    // Upload image to Cloudinary
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      imageData = {
        url: result.secure_url,
        publicId: result.public_id,
      };
    }

    const newBlog = await Blog.create({
      title: req.body.title,
      author: req.body.author,
      content: req.body.content,
      userId: req.userId,
      image: imageData,
    });

    res.status(201).json(newBlog);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

/* ===================== GET ALL BLOGS ===================== */
const getAllBlog = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

/* ===================== GET MY BLOGS ===================== */
const getMyBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ userId: req.userId }).sort({
      createdAt: -1,
    });
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blogs" });
  }
};

/* ===================== GET BLOG BY ID ===================== */
const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

/* ===================== UPDATE BLOG ===================== */
const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!blog) {
      return res.status(404).json({ message: "Blog not found or unauthorized" });
    }

    // Update image if new image uploaded
    if (req.file) {
      // delete old image
      if (blog.image?.publicId) {
        await cloudinary.uploader.destroy(blog.image.publicId);
      }

      const result = await cloudinary.uploader.upload(req.file.path);
      blog.image = {
        url: result.secure_url,
        publicId: result.public_id,
      };
    }

    blog.title = req.body.title || blog.title;
    blog.author = req.body.author || blog.author;
    blog.content = req.body.content || blog.content;

    await blog.save();

    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

/* ===================== DELETE BLOG ===================== */
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!blog) {
      return res.status(404).json({ message: "Blog not found or unauthorized" });
    }

    // delete image from cloudinary
    if (blog.image?.publicId) {
      await cloudinary.uploader.destroy(blog.image.publicId);
    }

    await blog.deleteOne();

    res.status(200).json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

/* ===================== EXPORT ===================== */
module.exports = {
  createBlog,
  getAllBlog,
  getMyBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
};
