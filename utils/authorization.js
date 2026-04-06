let authorize = (...allowedRoles)=>{
    return async (req,res,next)=>{
        if(!req.user || !allowedRoles.includes(req.user.role)){
            return res.status(403).json("You are not Authorized to Access");
        }
        next()

}
    
}
module.exports = authorize;