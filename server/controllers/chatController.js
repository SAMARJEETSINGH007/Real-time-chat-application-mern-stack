const router=require('express').Router();
const Chat=require('./../models/chat')
const authMiddleWare=require('./../middleware/authmiddleware')
router.post('/create-new-chat',authMiddleWare,async (req,res)=>
{
    try {
        const chat=new Chat(req.body);
        const savedChat=await chat.save();

        res.status(201).send(
            {
                message:'Chat created successfully!',
                success:true,
                data:savedChat
            }
        )
    } catch (error) {
        res.status(400).send(
            {
                message:error.message,
                success:false
            }
        )
    }
})
router.get('/get-all-chats',authMiddleWare,async (req,res)=>
{
    try
    {
        const allchats=await Chat.find({members:{$in:req.userId}});
        res.status(200).send(
            {
                message:'Chat fetched  successfully!',
                success:true,
                data:allchats
            }
        )
    }catch(error)
    {
        res.status(400).send(
            {
                message:error.message,
                success:false
            }
        )
    }

})
module.exports=router;