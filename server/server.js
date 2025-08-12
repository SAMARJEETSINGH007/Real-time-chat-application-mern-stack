const dotenv=require('dotenv');
dotenv.config({path:'./config.env'})//THIS LINE MUST COME AFTER THE require('./app')
const app=require('./app');
const dbconfig=require('./config/dbConfig');
const port=process.env.PORT_NUMBER||5000;
app.listen//listen METHOD WILL MAKE THE app.js TO RESPOND TO THE INCOMING REQUESTS
(
    port,()=>
    {
        console.log('Listening to requests on PORT:'+port)
    }
) 