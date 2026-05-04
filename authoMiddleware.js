 const middleware=async(req,res,next)=>{
    if(!req.session.clients){
        return res.status(401).json({message:"anauthorized"});
    }
    next();
 };
 module.exports=middleware;