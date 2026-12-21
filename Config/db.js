const mongoose = require('mongoose')

const connectionString=process.env.connection_string

mongoose.connect(connectionString).then(res=>{
    console.log("mongoDB Database connected to bookStore Server");
    
}).catch(err=>{
    console.log("connection failed",err);
    
})

