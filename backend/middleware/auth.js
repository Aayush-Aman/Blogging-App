const jwt=require("jsonwebtoken")
module.exports=function(req,res,next){
    const token=req.cookies.token;
    if(!token)return res.status(404).json({
        message:"Authentication failed"
    })
    const tokenData=jwt.verify(token,process.env.JWT_SECRET);
    console.log(tokenData)
    req.userId=tokenData.id;
    next();
}