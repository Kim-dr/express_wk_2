const express = require('express');

//pick the router
const router = express.Router();

const Student = require('../models/Student');

// CRUD OPERATIONS
// Get all students (fetch all)
router.get('/', async (req, res) => { //request - what the user is asking for, response
    try {
        const students = await Student.find(); // go to database and fetch all the students 
        res.json(students); //message sent back to the user
    } catch (error) {
        res.status(500).json({message: error.message}); // message sent back to the user
    }
});



// Create a new student
router.post("/", async (req, res) => {
    const {name, age, email} = req.body; //info sent by frontend to db

    try {
        const student = new Student({name, age, email}); //message that is send to backend
        const saved = await student.save(); // wait for the student to be saved in the db
        res.status(201).json({saved}); // 201 means something has been created successfully 
    } catch (error) {
        res.status(400).json({message: error.message}); //client side error
    }
});

//Update student by ID
router.put("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
        req.params.id, // grab profile id
        req.body, // grab  body details
        {new: true} // to return the updated student information
        );
        res.json(student);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
});

//delete student by ID
router.delete("/:id", async(req, res) => {
    try {
        await Student.findByIdAndDelete(
            req.params.id
        );
        res.json({message: "Student deleted, Bye!!"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

// const express = require("express")
// const router = express.Router();

router.get('/test', (req, res) => {
    res.json({ message: "Test route working!" });
});

module.exports = router; //export the router only 




// const express = require("express");
// const router = express.Router();

// router.get("/", (req, res) => {
//     console.log("GET /students route hit");
//     res.json({ message: "Students route is working!" });
// });

// module.exports = router;