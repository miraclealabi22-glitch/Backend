const express = require('express')
const router = express.Router()

const {getSignUp, postSignUp, getDashBoard, deleteStudent, editStudent, sendMail} = require('../controller/user.controller')

router.get('/register',getSignUp)
router.post('/register', postSignUp)
router.get('/dashboard', getDashBoard)
router.post('/delete', deleteStudent)
router.post('/edit', editStudent);
router.get('/sendmail', sendMail)

module.exports = router