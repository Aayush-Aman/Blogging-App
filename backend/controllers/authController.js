const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")
const { PrismaClient } = require("../generated/prisma");

const prisma =new PrismaClient()
module.exports.postSignup=async function(req,res){
    try{
    const{username,email,password}=req.body;//body me ayega data
    const hashed=await bcrypt.hash(password,12);
    const newUser=await prisma.user.create({data:{username,email,password:hashed}});
    const token=jwt.sign({userId:newUser.id},process.env.JWT_SECRET,{expiresIn:'1d'});
    res.cookie('token',token,{
        httpOnly:true,
        secure: process.env.NODE_ENV==='production',
        sameSite:'lax',
        maxAge:86400000,
    });
    const user=await prisma.user.findUnique({
        where:{id: newUser.id},
        select:{id:true,username:true,email:true},
    });
    res.status(200).json({user});

    }
    catch(error){
            console.log(error)
            res.status(400).json({message:'signup failed',error})
    }
    

}

//login route ki bari 
module.exports.postLogin=async function(req,res){
    try{
    const{email,password}=req.body;//body me ayega data
    const user=await prisma.user.findUnique({where:{email}});
    if(!user)return res.status(404).json({error:"User not found"});
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch)return res.status(404).josn({error:"Invalid credential"});
    const token=jwt.sign({id:user.id},process.env.JWT_SECRET,{expiresIn:'1d'})

    res.cookie('token',token,{
        httpOnly:true,
        secure:process.env.NODE_ENV=="production",
        sameSite:'lax',
        maxAge:24*60*60*1000
    });
    res.josn({user:{id:user.id,username:user.name,email}});

    }
    catch(error){
            console.log(error)
            res.status(500).json({message:'Login failed',error})
    }
    

}