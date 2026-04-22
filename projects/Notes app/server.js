// imports
const express = require("express") //importing express package
const app = express() // creates a express application
const dotenv = require("dotenv").config() //this allows me to use my .env values in this file
const mongoose = require("mongoose")
const morgan = require('morgan')
const session =require('express-session')
const methodOverride =require('method-override')


app.use(express.static('public')) // my app will serve all static files from public folder
app.use(express.urlencoded({ extended: false }));
app.use(morgan('dev'))
//for delete
app.use(methodOverride('_method'))

// for login 
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  })

)






async function connectToDB(){ //connection to the database
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to Database")
    }
    catch(error){
        console.log("Error Occured",error)
    }
}


connectToDB() // connect to database














// Routes go here
app.use('/auth',require('./controllers/auth.js'))
app.use('/notes',require('./controllers/notes.routes.js'))
 
app.get('/',(req,res) => {
    res.redirect('/auth/sign-in')
})

app.listen(3000,()=>{
    console.log('App is working')
}) // Listen on Port 3000


