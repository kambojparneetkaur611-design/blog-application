const express =  require("express")
const userRouter = require("./routes/userRouter")
const mongoose = require("mongoose")
const cors = require("cors")
const BlogRouter = require("./routes/BlogRouter")
const path = require("path")
const app = express()
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/user',userRouter)
app.use('/blog',BlogRouter);


mongoose.connect("mongodb://localhost:27017/mymerndb1")
.then(()=>console.log("connected to MongoDB"))
.catch((err)=>console.log(err));
app.listen(8000, () =>  {
    console.log("server is running on http://localhost:8000");

})