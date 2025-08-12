const router=require('express').Router();
const User=require('./../models/user');
const authMiddleware=require('../middleware/authmiddleware')

//GET the details of the user currently logged in
router.get('/get-logged-user',authMiddleware,async(req,res)=>
{
    try {
        const user=await User.findOne({_id:req.userId});
        res.send(
            {
                message:'User sent successfully!',
                success:true,
                data:user
            }
        )
    } 
    catch (error) {
        res.send(
            {
                message:error.message,
                success:false
            }
        )
    }
})

router.get('/get-all-user',authMiddleware,async(req,res)=>
{
    try {
        const userId=req.userId;
        const allUsers=await User.find({_id:{$ne:userId}});
        res.send(
            {
                message:'All users fetched successfully!',
                success:true,
                data:allUsers
            }
        )
    } 
    catch (error) {
        res.send(
            {
                message:error.message,
                success:false
            }
        )
    }
})

module.exports=router;