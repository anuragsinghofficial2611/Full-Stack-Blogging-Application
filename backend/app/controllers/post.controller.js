const express = require('express');
const router = express.Router();
const postModel = require('../models/post.model.js');


const createPost = async (req,res) => {
    try{
        const { title, description } = req.body;

        if(!title || !description ) {
            return res.status(400).json({message:"all fields are required to create a post"});
        }

        const post = await postModel.create({
            title,
            description,
            author: req.user.id
        });

        return res.status(200).json({
            message:"Post created",
            post
        })

    } catch(error){
        console.log(error)
        res.status(500).json({message: "internal server error occured"})
    }
}

module.exports = { createPost }