const User = require("../models/userModels")
const { validationResult } = require("express-validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const getAllUsers = async(req,res)=>{
    try{
        let users = await User.find();
        res.status(200).send(users);
    }
    catch(error){
        res.status(500).send({message:"server error"})
    }
   
}
const verifyToken = async (req,res)=>{
    try{
        let header = req.header.authorization
    if(!header){
        return res.status(404).send("unauthorized access")
    }
    let token = header.split('')[1];
     if(!token){
        return res.status(404).send("unauthorized access")
    }
    let {id}= jwt.verify(token,"thisisyoursecretkey"); 
    let userdata = await User.findById(id)
    res.status(202).send(userdata)
    }
    catch(error){
        res.status(500).send(error.message);
    }
}
const registerUser = async(req,res)=>{
    let result = validationResult(req);
    let error = result.errors
    if (error.length > 0){
    let err = error.map((error)=>{
        return error.msg;
    });
    console.log(err);
    return res.status(404).send(error)
   
}
    let data =  req.body;
    console.log(data);
    let existingUser = await User.findOne({email:data.eamil});
    if (existingUser) {
        return res.status(404).send({message:"User alraedy exists"});
    }
    
    let hashPassword = bcrypt.hashSync(data.password, 10);
    let newUser = await User.create({...data,password:hashPassword});
    res.status(201).send(newUser);
}

const loginUser = async(req,res)=>{
let{email,password} = req.body;
let user = await User.findOne({email:email});
if(!user){
    return res.status(404).send({mesage:"no user found register first"});
}
let result = bcrypt.compareSync(password,user.password);
if(!result){
res.status(400).send({message:"invalid credentials"});
}

let token = jwt.sign({id: user._id},"thisisyoursecretkey")
res.status(202).send({user,token});
console.log(token)
};
module.exports={getAllUsers, registerUser, loginUser, verifyToken};