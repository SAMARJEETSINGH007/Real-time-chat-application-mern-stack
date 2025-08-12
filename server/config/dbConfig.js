const mongoose=require('mongoose')

//CONNECT TO THE mongodb database
mongoose.connect(process.env.CONN_STRING);

const db=mongoose.connection;

db.on('connected',()=>
{
    console.log('DB CONNECTION SUCCESSFUL! o(:-)');
})
db.on('error',(err)=>
{
    console.log('DB CONNECTION FAILED!',err)
})
db.on('disconnected',()=>
{
    console.log('MongoDb disconnected!')
})
console.log('Hello SJS007')
module.exports=db;