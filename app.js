const express = require('express');
const router = require('./routes/routes.js');
const errHandler = require('./middleware/errHandle.js');
const connectDB = require('./config/connectDb.js');
const app = express();


require('dotenv').config();

// conneting to db

connectDB();


 



// middleware

app.use(express.json());
app.use('/',router);

app.use(errHandler);


const PORT = process.env.API_PORT || 6000
// lisitening port
app.listen(PORT, () => {
    console.log(`your project is running on: http://localhost:${PORT}`);

})  