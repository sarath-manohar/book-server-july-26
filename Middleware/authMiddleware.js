const jwt =require('jsonwebtoken')

const authMiddleWare=(req,res,next)=>{
    console.log("inside auth middleware")
    const token=req.headers['authorization'].split(" ")[1]
    // console.log(token);
    if(token){
       try{
         const jwtResponse= jwt.verify(token,process.env.JWT_SECRET)
        // console.log(jwtResponse);
        req.payload=jwtResponse.userMail
        next()
       }catch(err){
        res.status(401).json("invalid token...please login")
       }
    }else{
         res.status(401).json("authorization failed...token missing")
    }
    
}

module.exports=authMiddleWare