const express = require('express')
const router = express.Router();
const { AiChat } = require('../../controllers/aichat.controller.js');

router.get('/chat', AiChat);

module.exports = router;