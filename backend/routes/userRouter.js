const express = require("express")
const { registerValidator } = require("../middleware/validator");
const {getAllUsers,registerUser,loginUser, verifyToken} = require("../controller/userController")
const Router = express.Router();
Router.get('/', getAllUsers);
Router.get('/verify', verifyToken);
Router.post('/register', registerValidator,registerUser)
Router.post('/login', loginUser)



module.exports =   Router;