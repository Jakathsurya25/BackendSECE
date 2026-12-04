/// client will send the token in the header of the request, verify token
const jwt = require('jsonwebtoken')
let auth = async(req,res,next)=>{
     let token = req.headers.authorization.split(' ')[1]
    try {
        if(!token){
            return res.status(401).json({msg:"token is required"})
        }
        req.user = await jwt.verify(token,process.env.JWT_SECRET)
        next();
    }catch(error){
        return res.status(401).json({msg:"authentication failed"})
    }
}
module.exports = auth 