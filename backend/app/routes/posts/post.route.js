const express = require('express');
const router = express.Router();
const { createPost } = require('../../controllers/post.controller.js')
const auth = require('../../middlewares/auth.middleware.js')

router.post('/create',auth,createPost);

module.exports = router;