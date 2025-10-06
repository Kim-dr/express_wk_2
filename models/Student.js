// draft a schema
const mongoose = require('mongoose');

// define schema(rules to follow to create collections aka tables in the DB)
const studentSchema = new mongoose.Schema({
    name: {type: String, required: true},
    age: {type: Number, required: true},
    email: {type: String, unique: true, required: true},
}, {timestamps: true});


//create a model(represents the collections aka tables)
const Student = mongoose.model("Student", studentSchema)

//export the model
module.exports = Student;