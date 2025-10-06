const express = require('express');
const dotenv = require('dotenv');

const connectDB = require("./config/db");

dotenv.config();


const app = express();

//MIDDLEWARE: parse JSON
app.use(express.json());

//connect DB
connectDB();

//routes
app.use("/students", require("./route/studentRoutes"));

//DEFAULT ROUTE (home page)
app.get("/", (req, res) => {
    res.send("API Server for Express JS is up and running..." );
});


app.use((req, res, next) => {
    console.log("Unhandled route:", req.method, req.url);
    next();
});


//start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

// main
// const express = require("express");
// const app = express();

// // Middleware
// app.use(express.json());

// // Routes
// app.use("/students", require("./routes/studentRoutes"));


// // Default route
// app.get("/", (req, res) => {
//     res.send("Main server is running...");
// });

// // Start server
// const PORT = 5000;
// app.listen(PORT, () => console.log(`Main server running on http://localhost:${PORT}`));