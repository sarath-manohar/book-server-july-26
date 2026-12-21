//Loads .env file contents into process.env by default.
require('dotenv').config()
// express
const express= require('express')
// cors
const cors =require('cors')
// routes
const router=require('./Router/route')

// config
require('./Config/db')
// create server using express
const bookServer= express()

// use cors
bookServer.use(cors())
// middleware-application specific middleware
bookServer.use(express.json())
// use routes
bookServer.use(router)
// This is a built-in middleware function in Express. It serves static files and is based on serve-static.
bookServer.use('/uploads',express.static('./uploads'))

//setup a port number
const PORT =process.env.PORT

bookServer.listen(PORT,()=>{
    console.log(`Book Store Server started running at PORT:${PORT}`);   
})

// resolve api (get request to http://localhost:4000/)
bookServer.get('/',(req,res)=>{
    res.status(200).send("<h1 style=color:blue>Book store srever started running!!!</h1>")
})
// resolve api (get request to http://localhost:4000/)
bookServer.post('/',(req,res)=>{
    res.status(200).send("Post Request")
})