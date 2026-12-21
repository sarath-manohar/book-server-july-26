const jwt =require('jsonwebtoken')

const adminMiddleWare=(req,res,next)=>{
    console.log("inside admin middleware")
    const token=req.headers['authorization'].split(" ")[1]
    // console.log(token);
    if(token){
       try{
         const jwtResponse= jwt.verify(token,process.env.JWT_SECRET)
        // console.log(jwtResponse);
        req.payload=jwtResponse.userMail
        const role= jwtResponse.role
        if(role=="admin"){
            next()
        }else{
             res.status(401).json("authorization failed...")
        }
       }catch(err){
        res.status(401).json("invalid token...please login")
       }
    }else{
         res.status(401).json("authorization failed...token missing")
    }
    
}

module.exports=adminMiddleWare