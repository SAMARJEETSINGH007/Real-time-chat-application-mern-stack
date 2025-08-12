const express=require('express');
const app=express();
const authRouter=require('./controllers/authcontroller');
const userRouter=require('./controllers/userController')
const chatRouter=require('./controllers/chatController');
const messageRouter=require('./controllers/messageController')
app.use(express.json())//parsing the data in a json format. 
app.use('/api/auth',authRouter);
app.use('/api/user',userRouter);
app.use('/api/chat',chatRouter);
app.use('/api/message',messageRouter);
module.exports=app;

//WE ARE INSTALLING THE nodemon PACKAGE AS THE DEV DEP. 
//HOW : npm install nodemon --save -dev
//WHY? THE FUNCTIONALITY OF THE PROJECT DOESNOT DEPEND ON THE PACKAGE.
//mongoose is a 3r prty application helping us connect to the mongo database.

//use auth controller router.
