const { postSignup, postLogin, me, logout, googleLogin } = require("../controllers/authController")

const express=require("express")
const router=express.Router()

router.post("/signup",postSignup)
router.post("/login",postLogin)
router.get("/me",me)
router.post("/logout",logout)
router.post("/googlelogin",googleLogin)
module.exports=router