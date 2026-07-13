const express = require('express');
const router = express.Router();
const auth = require('../../middlewares/auth.middleware.js')
const postModel = require('../../models/post.model.js')

router.get('/userposts/:userid',auth, async (req,res) => {
    try{

        const userid = req.params.userid;
        console.log(userid)
        const userposts = await postModel.find({
            author: userid
        })
        res.json({
            userposts
        })
    } catch(error){
        console.log(error);
        res.status(500).json({
            message: "server error"
        })
    }
})

module.exports = router;