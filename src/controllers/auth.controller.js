const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const emailservices = require('../services/email.services');
const tokenBlacklistModel = require('../models/blackList.model');

/**
 * - user register controller
 * - post /api/auth/register
 */

async function userRegisterController(req,res){
const {email,name,password} = req.body;

const isExist = await userModel.findOne({email:email})

if(isExist){
    return res.status(422).json({
        messsage:"User already exists with this email",
        status:"failed"
    })
}

const user = await userModel.create({
    email,name,password
})

const token = jwt.sign({userId:user._id},process.env.JWT_SECRET_KEY,{expiresIn:"3d"})

res.cookie("token",token)

res.status(201).json({
    user:{
        id:user._id,
        name:user.name,
        email:user.email
    },
    token
})
await emailservices.sendRegistrationEmail(user.email,user.name);


}

/**
 * - user login controller
 * - post /api/auth/login
 */

async function userLoginController(req,res){
    const {email,password} = req.body;

    const user = await userModel.findOne({email}).select("+password")
    if(!user){
        return res.status(401).json({
            messsage:"Email or password is incorrect",
            status:"failed"
        })
    }

    const isValidPassword = await user.comparePassword(password)

    if(!isValidPassword){
        return res.status(401).json({
            messsage:"Email or password is incorrect",
            status:"failed"
        })
    }

    const token = jwt.sign({userId:user._id},process.env.JWT_SECRET_KEY,{expiresIn:"3d"})

res.cookie("token",token)

res.status(200).json({
    user:{
        id:user._id,
        name:user.name,
        email:user.email
    },
    token
})
 




}

async function userLogoutController(req,res){
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]
    if(!token){
        return res.status(200).json({
            message:"logout successfully",
        })
    }
    res.cookie("token")

    await tokenBlacklistModel.create({
        token:token,
        
    })

    res.status(200).json({
        message:" User logout successfully",
    })

}

module.exports = {
    userRegisterController,
    userLoginController,
    userLogoutController
}