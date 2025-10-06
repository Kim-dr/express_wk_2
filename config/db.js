const mongoose = require('mongoose');
require ('dotenv').config();

//spining up a connection to the database
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI,{
         useNewUrlParser: true,
         useUnifiedTopology: true,
        });
        console.log("MongoDB Connected...");

        // incase the connection fails
    } catch (error) {
        console.error(error.message); // zoom in on the error message
        process.exit(1); //exit uses either 0 or 1. 0 means success, 1 means failure
    }

};

//Separate the database logic from the main server logiv 
module.exports = connectDB;