const express = require( 'express');
const cors = require ('cors');
const app = express();
const dotenv = require('dotenv')
const mongoose = require('mongoose')

const studentRouter = require('./route/student.route')
dotenv.config()
const port = process.env.PORT
const URI = process.env.URI
app.use(express.json())
app.set('view engine', 'ejs')
app.use(express.urlencoded({extended: true}))
app.use('/student', studentRouter)
app
app.use(cors())

mongoose.connect(URI)
.then(()=> {
    console.log('connect sucessfuly');
    
})
.catch((err) => {
console.error('error connecting to mongodb', err);

})




app.listen(port, () => {
console.log(`i am runing on PORT ${port} `);

})
