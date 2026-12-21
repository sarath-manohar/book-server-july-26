const users = require('../Model/userModel')
const bCrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


// registerController
exports.registerController = async (req, res) => {
    console.log("inside register controller");
    const { username, email, password } = req.body
    // console.log(username,email,password);
    //    find in db
    const existingUser = await users.findOne({ email })
    if (existingUser) {
        res.status(409).json("user already exist...please login")
    } else {
        // if not present in db add user deatils and send response as newUser
        const encryptedPassword = await bCrypt.hash(password, 10)
        const newUser = await users.create({
            username, email, password: encryptedPassword
        })
        res.status(200).json(newUser)
    }
}
// loginController
exports.loginController = async (req, res) => {
    console.log("inside login controller");
    const { email, password } = req.body
    // console.log(username,email,password);
    //    find in db
    const existingUser = await users.findOne({ email })
    if (existingUser) {
        const isPasswordMatch = await bCrypt.compare(password, existingUser.password)
        if (isPasswordMatch) {
            const token = jwt.sign({ userMail: email, role: existingUser.role }, process.env.JWT_SECRET)
            res.status(200).json({ user: existingUser, token })
        } else {
            res.status(409).json("invalid password")
        }
    } else {
        res.status(409).json("invalid email")

    }
}
// googleLoginController
exports.googleLoginController = async (req, res) => {
    console.log("inside google Login Controller");
    const { email, password, username, picture } = req.body
    // console.log(username,email,password);
    //    find in db
    const existingUser = await users.findOne({ email })
    if (existingUser) {
        const token = jwt.sign({ userMail: email, role: existingUser.role }, process.env.JWT_SECRET)
        res.status(200).json({ user: existingUser, token })
    } else {
        const encryptedPassword = await bCrypt.hash(password, 10)
        console.log(encryptedPassword);
        
        const newUser = await users.create({
            username, email, password: encryptedPassword, profilePic:picture
        })
        const token = jwt.sign({ userMail: email, role: newUser.role }, process.env.JWT_SECRET)
        res.status(200).json({ newUser, token })
    }
}

// editUserController
exports.editUserController=async(req,res)=>{
    console.log( "inside edit User Controller" );
    const {id}=req.params
    const email=req.payload
    const{username,password,bio,profilePic,role}=req.body
    // console.log(username,password,bio,ProfilePic,role);
    const encryptedPassword=await bCrypt.hash(password,10)
    const updatePicture=req.file?req.file.filename:profilePic
   
    const updateUser= await users.findByIdAndUpdate({_id:id},{
        username,email,password:encryptedPassword,bio,profilePic:updatePicture,role
    },{new:true})
    res.status(200).json(updateUser)    
}


// getAllUserController
exports.getAllUserController = async (req, res) => {
    console.log("inside get AllUser Controller");
    const allUsers = await users.find({role:{$ne:'admin'}})
    res.status(200).json(allUsers)
}