const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },
    content: {  
        type: String,
        required: true
    },
    author: {   
        type: String,
        required: true,
        trim: true  
    },
    imgUrl: {
        
url:{
    type:String,
},
publicId:{
     type:String,
    },
   
},
    userId: { type: mongoose.Schema.Types.ObjectId, required: true },
}, { timestamps: true });

const Blog = mongoose.model('Blog', blogSchema);

module.exports = Blog;




// const mongoose = require("mongoose");

// const blogSchema = new mongoose.Schema(
//   {
//     title: {
//       type: String,
//       required: true,
//     },
//     author: {
//       type: String,
//       required: true,
//     },
//     content: {
//       type: String,
//       required: true,
//     },
//     imgUrl: {
//       type: String,
//       default: ''
//     },
//     userId: { type: mongoose.Schema.Types.ObjectId, required: true }
//     },
//       { timestamps: true }
    
// );

// module.exports = mongoose.model("Blog", blogSchema);
