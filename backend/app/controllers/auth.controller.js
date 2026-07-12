const express = require('express');
const app = express.Router();
const userModel = require('../models/user.model.js');
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const registerUser = async (req,res) => {
    try{
        const { name,username,email,password } = req.body;
        if(!name||!username||!email||!password) return res.send(400).json({message:"all fields are required"});
        console.log("register controller executed");
        const findUser = await userModel.findOne({email});
        if(findUser) return res.status(409).json(
            {
                message:"user already exists",
                findUser
            }
        );
        console.log("content after finduser executed");

        const hashedpassword = await bcrypt.hash(password,10);

        const user = await userModel.create({
            name,
            username,
            email,
            password: hashedpassword
        })
        return res.status(200).json({
            success: true,
            message: "user registered scuessfully"
        })

    }catch(error){
        console.log("error occured in registering the user" ,error);
        res.status(500).json({
            message: "unexpected error occured from server side"
        })
    }
}


const loginUser = async (req, res) => {
    try {

        const { email,password } = req.body;
        if(!email || !password) return res.status(400).json({message: "email and password are required"})
        const user = await userModel.findOne({email});

        if (user) {
            const isMatch = await bcrypt.compare(password,user.password);
            if(!isMatch) return res.status(401).json({message:"Invalid Password"});

            const token = jwt.sign({
                id: user._id,
                email: user.email   
            },process.env.JWT_SECRET);
            res.status(200).json({
                success: true,
                token,
                user
            });
            
            


        } else {
            return res.status(404).json({
                message: "user not found"
            })
        }
    } catch(error) {
        return res.status(500).json({
            message: "Error Occured in server"
        })
    }
}

module.exports = { registerUser ,loginUser }


