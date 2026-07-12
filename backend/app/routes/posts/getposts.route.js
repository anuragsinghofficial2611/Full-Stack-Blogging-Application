const express = require('express');
const router = express.Router();
const postModel = require('../../models/post.model.js')

router.get('/getposts', async (req, res) => {
    try {

        const posts = await postModel.find().populate("author");
        return res.status(200).json({
            posts
        })
    } catch(error){
        console.log(error);
        return res.status(500).json({
            message : "unexpected server error occured"
        })
    }
})

module.exports = router