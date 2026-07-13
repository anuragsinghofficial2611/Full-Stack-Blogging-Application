const path = require('path');
const app = require('./app.js');
require('dotenv').config({
    path: path.resolve(__dirname, '../.env'),
});

const connectDB = require('./configs/db.js');
const grok = require('./configs/grok.js');

connectDB();
grok();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`server is live at port ${PORT}`);
});
