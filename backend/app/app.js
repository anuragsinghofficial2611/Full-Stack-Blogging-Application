const express = require('express');
const app = express();
const cors = require('cors')
app.use(cors())
const authUser = require('./routes/auth.route.js');
const userProfile = require('./routes/profile/user.js');
const createPost = require('./routes/posts/post.route.js')
const getPost = require('./routes/posts/getposts.route.js')
const getUser = require('./routes/user/getuser.js');

app.use(express.json());

app.use('/api/auth',authUser)
app.use('/user',userProfile)
app.use('/post/',createPost)
app.use('/posts/',getPost)
app.use('/getuser',getUser);

module.exports = app;