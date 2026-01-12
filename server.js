const express = require('express');

const app = express();

require("dotenv").config();

const errorMiddleware = require('./middleware/errorMiddleware');

const mongoose = require("mongoose");

const logger = require('./utils/logger')

const userRoute = require('./routes/user.route');

const cors = require('cors');

app.use(cors()); 
const authMiddleware = require('./middleware/auth.middleware');
const rateLimitter = require('./middleware/rateLimitter');




mongoose
.connect("mongodb://localhost:27017/UserManagement")
.then(() => logger.info("Connected to database")) // Arrow function use kar
.catch((err) => logger.error("Error occured while connected to DB", err));



const port = process.env.PORT || 4000; // Backup port rakho

app.use(express.json()); // CRITICAL: Allows reading JSON body

app.use(express.urlencoded({ extended: false }));



app.use("/api", rateLimitter,userRoute);



app.use(errorMiddleware);

app.listen(port, () => {

console.log(`Server is listening on port ${port}`);

});

