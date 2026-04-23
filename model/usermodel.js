const mongoose = require('mongoose');
let studentSchema = mongoose.Schema({
    firstName: {type: String, required: true,},
    lastName: {type: String, required: true,},
    email: {type: String, required: true, unique: [true, 'email already exist']},
    password: {type: String, required: true},
  

})
let studentModal = mongoose.model('student', studentSchema)
module.exports = studentModal