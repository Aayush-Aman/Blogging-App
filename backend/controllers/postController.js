const {PrismaClient} =require('../generated/prisma')
const prisma =new PrismaClient();
// const cloudinary = require('cloudinary').v2

//configuring the cloudinary
/*
cloudinary.config({ 
  cloud_name: process.env.my_cloud_name, 
  api_key: process.env.my_key, 
  api_secret: process.env.my_secret
});

*/
module.exports.createPosts=async (req,res)=>{
    try{
    // console.log(req.file)
    // const result=await cloudinary.uploader.upload(req.file.path)
    const imgUrl=req.file.path;
    const {title,content}=req.body;
    if(!title || !content)return res.status(401).json({msg:'title and content both are required !'})
    const post=await prisma.post.create({
        data: {title,content,authorId:req.userId,image:imgUrl}
    })
    res.status(200).json({
        message:"post added successfully",
        // url:result.secure_url,
        post
    })
    }
    catch(err){
        console.log(err);
         res.status(500).json({msg:'error creating a post'})
         err
    }


}
module.exports.getAllPost=async function(req,res){
    const posts=await prisma.post.findMany({
        include:{author :{select: {id:true,username:true}}},
        orderBy:({createdAt:'desc'})

    })
    return res.status(200).json(posts)
}
module.exports.getPostById =async function(req,res){
    const id=Number(req.params.id);
    const Post =await prisma.post.findUnique({where:{id}});
  
    if(!Post)return res.status(404).json({msg:'Not found'});
    res.json(Post);
}
module.exports.EditPost=async function(req,res){
    const id=Number(req.params.id);
    const {title,content}=req.body;
    console.log(title);
    const authorisedUser=await prisma.post.findUnique({where:{id}});
    if(req.userId !== id.authorId)return res.status(401).json({msg:'you are not authorized for this action'})
    const Post=await prisma.post.update({where:{id},data:{title,content}});
    res.json(Post);

}
module.exports.DeletePost=async function(req,res){
    const id=Number(req.params.id);
    const Post=await prisma.post.delete({where:{id}});
    console.log(Post);
    res.status(204).end();
}