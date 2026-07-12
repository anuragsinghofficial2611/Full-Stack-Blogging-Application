const express = require('express')
const router = express.Router();
const authMiddleware = require('../../middlewares/auth.middleware.js');
const userModel = require('../../models/user.model.js');

router.get(`/profile`, authMiddleware, async (req, res) => {
    try {
        const user = await userModel.findById(req.user.id)
        res.json(user);
    } catch(error){
        console.log(error);
        res.status(500).json({message:"error occured in server"})
    }
});

module.exports = router;