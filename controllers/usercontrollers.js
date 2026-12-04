let Users = require('../models/usermodels')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const sendEmail = require('../utils/gmail')

let signup = async(req,res)=>{
    const {username,password,email,role}= req.body
    //s1 - verify whether the user is providing all the required fields or not?

    if(!username || !password || !email || !role){
        return res.json({msg:"misssing required fields"})
    }
    // s2 - verify whether the user is already registered or not?
   let userfound = await Users.findOne({username})
   if(userfound){
    return res.json({msg:"user already exists"})
   }
   // s3 - create a new user
  let hashedPassword= await bcrypt.hash(password,10)
   await Users.create({username,password:hashedPassword,email,role})

    res.json({msg:"user registered successfully"})
    await sendEmail(email,username)
}

let signin = async(req,res)=>{
    const {email,password}= req.body
    //c1 - verify whether the user is providing all the required fields or not?
    if(!email || !password){
        return res.json({msg:"missing required fields"})
    }
    //c2 - verify whether the user is already registered or not?
    let userfound = await Users.findOne({email})
    if(!userfound){
        return res.json({msg:"user not found"})
    }
    //c3 - verify whether the password is correct or not?
    let isPasswordCorrect = await bcrypt.compare(password,userfound.password)
    if(!isPasswordCorrect){
        return res.json({msg:"invalid password or invalid email"})
    }
    let token = await jwt.sign({useremail:email,role:userfound.role,aud:'sece backend'},
         process.env.JWT_SECRET,{expiresIn:'10d'}    )
    res.json({msg:"login successful", token

    })
    }
module.exports = {signup,signin}