
    const jwt=require("jsonwebtoken");


const authencationuser=(req,res,next)=>{
try{
const authHeader=req.headers.authorization;
if(!authHeader||authHeader.startWith("Bearer  ")){


    return res.status(401).json({message:"user Unauthorized."})
}

if(!token){

    return res.status(401).json({message:"token missing"});
}

const token=authHeader.split(" ")[1];


const decoded=jwt.verify(
    token,
   process.env.JWT_SECRET
);

req.user=decoded;
next();

}


catch(error){
    return res.status(401).json({message:"invalid token expired token"})
}

}


module.exports=authencationuser;