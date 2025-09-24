
const {Router}=require("express");
const {userModel, courseModel}=require("../db");
const userRouter=Router();
const jwt=require("jsonwebtoken");
const {JWT_USER_SECRET}=require("../config")
const {userMiddleware}=require("../middleware/user")
const {purchaseModel}=require("../db")

        userRouter.post("/signup",async function(req,res){
            const {email,password,firstName,lastName}=req.body;
            await userModel.create({
                email:email,
                password:password,
                firstName:firstName,
                lastName:lastName

            })

            res.json({
                message:"signup succeded"
            })
        })
        userRouter.post("/signin",async function(req,res){
            const {email,password}=req.body;
             const user=await userModel.findOne({
                email:email,
                password:password
            })
            if(user){
                const token=jwt.sign({
                    id:user._id
                },JWT_USER_SECRET)
                
                res.json({
                    token:token
                })
            }else{
            res.json({
                message:"signin failed"
            })
        }
        })
        userRouter.get("/purchases",userMiddleware,async function(req,res){
           const userId=req.userId;

           const purchases=await purchaseModel.find({
            userId,
           })

           const courseData=await courseModel.find({
                _id:{$in:purchases.map(x=>x.courseId)}
           })

            res.json({
               purchases,
               courseData
            })
        })
    
module.exports={
    userRouter:userRouter
}    