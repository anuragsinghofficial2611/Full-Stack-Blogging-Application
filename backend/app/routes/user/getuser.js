const express = require('express');
const router = express.Router();
const userModel = require('../../models/user.model')
const auth = require('../../middlewares/auth.middleware.js')

router.get("/user",auth,async (req,res) => {
    console.log(req.user)
    const user = await userModel.findById(req.user.id);
    await console.log(user)
    res.json({
        user
    });
})

module.exports = router;