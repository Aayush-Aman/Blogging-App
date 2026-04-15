const express=require("express")
const router=express.Router();
const postctrl=require("../controllers/postController")

router.get("/:id",postctrl.getPostById);

module.exports=router;