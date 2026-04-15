const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")
const { PrismaClient } = require("../generated/prisma");
const { OAuth2Client } = require("google-auth-library");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const prisma =new PrismaClient()
module.exports.postSignup=async function(req,res){
    try{
    const{username,email,password}=req.body;//body me ayega data
    const hashed=await bcrypt.hash(password,12);
    const newUser=await prisma.user.create({data:{username,email,password:hashed}});
    const token=jwt.sign({id:newUser.id},process.env.JWT_SECRET,{expiresIn:'1d'});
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
    if(!isMatch)return res.status(404).json({error:"Invalid credential"});
    const token=jwt.sign({id:user.id},process.env.JWT_SECRET,{expiresIn:'1d'})

    res.cookie('token',token,{
        httpOnly:true,
        secure:process.env.NODE_ENV=="production",
        sameSite:'lax',
        maxAge:24*60*60*1000
    });
    res.json({user:{id:user.id,username:user.name,email}});

    }
    catch(error){
            console.log(error)
            res.status(500).json({message:'Login failed',error})
    }
    

}
module.exports.me=async function(req,res){
    try{
    const token=req.cookies.token;
    if(!token){
        return res.status(401).json({msg: 'User is not logged in'});
    }
    const userId=jwt.verify(token,process.env.JWT_SECRET).id;
    const curr_user=await prisma.user.findUnique({where:{id:userId}});
    console.log(curr_user);
    res.status(200).json({"authenticated":true,user:curr_user});
    }
    catch(err){
        console.log("me wale fn me fus rha h ",err)
         return res.status(401).json({ msg: 'Invalid or expired token' });
    }
}
module.exports.logout = async function (req, res) {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
    });

    return res.status(200).json({ message: "Logged out successfully" });
};
module.exports.googleLogin=async (req,res)=>{
     try {
        console.log("hit hua ")
    const { token } = req.body;

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    // 🔥 Extract user details
    const email = payload.email;
    const username = payload.name;

    console.log({email,username});
     const user_found=await prisma.user.findUnique({where:{email}});
    if(user_found){
        console.log("existing user par dobara nahi bna rhe h ",user_found)
        const Token=jwt.sign({id:user_found.id},process.env.JWT_SECRET,{expiresIn:'1d'})
        res.cookie('token',Token,{
        httpOnly:true,
        secure: process.env.NODE_ENV==='production',
        sameSite:'lax',
        maxAge:86400000,
    });
     return res.status(200).json({
        user: {
          id: user_found.id,
          username: user_found.username,
          email: user_found.email,
        },
      });
    }


    // TODO: DB logic here
    const newUser=await prisma.user.create({data:{username,email}});
    const Token=jwt.sign({id:newUser.id},process.env.JWT_SECRET,{expiresIn:'1d'});
    res.cookie('token',Token,{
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
  } catch (err) {
    res.status(401).json({ error: "Invalid Google token" });
  }
}
