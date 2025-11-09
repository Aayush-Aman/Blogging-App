const express =require("express")
const app=express()
const path =require("path")
require ("dotenv").config()
const cors=require("cors")

const port=4444;

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

//api k liye route 
app.use('/api/auth',require('./routes/auth'))


app.listen(port,(req,res)=>{
    console.log("server is listening ")
})