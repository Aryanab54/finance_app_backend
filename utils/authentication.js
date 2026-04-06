let jwt = require('jsonwebtoken');

let auth = (req,res,next)=>{
let token = req.headers.authorization?.split(" ")[1]


if(!token){return res.status(401).json("Access Denied")}

try {
    let data = jwt.verify(token,process.env.JWT_SECRET)
   
req.user = data;

next()
} catch (error) {
    return res.status(401).json("Invalid Token")
}



}

module.exports = auth;