const express=require('express')
const router=express.Router();
const autho=require('../middleware/auth')
const postctrl=require('../controllers/postController')
const multer  = require('multer')
const {storage}=require("../middleware/cloudConfig")

/*
//updating multer storage disk 
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads')
  },
  filename: function (req, file, cb) {
    // console.log(file)
    const exten='.jpg';
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' +uniqueSuffix+ exten)
  }
})

*/
const upload = multer({ storage: storage })



router.post('/',autho,upload.single('image'),postctrl.createPosts)
router.get('/',postctrl.getAllPost)
router.put('/editpost/:id',postctrl.EditPost);
router.delete('/deletepost/:id',postctrl.DeletePost);

module.exports=router

