console.log("Working");

const express = require('express')
const app = express()

const mydatabase = require('./src/config/db');
const router = require('./src/router/userRouter');
app.use('/user',router)

mydatabase.on('open',()=>{
    app.listen(8090,()=>{
        console.log('The Server is Running');
        
    })
})

mydatabase.on('error',()=>{
    console.log('An Error Occured');
})