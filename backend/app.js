const express =require("express")
const app=express()
const path =require("path")
require ("dotenv").config()
const cors=require("cors")
const cookieParser=require("cookie-parser")
const cloudinary = require('cloudinary').v2


const port=4444;

app.use(cookieParser())
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

//api k liye route 
app.use('/api/auth',require('./routes/auth'))
app.use('/api/posts',require('./routes/posts'))
app.use('/api/getpostbyid',require('./routes/getid'))





app.listen(port,(req,res)=>{
    console.log("server is listening ")
})