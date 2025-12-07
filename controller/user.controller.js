import User from '../models/user.model.js';

//get all users
export const getUser = async(req,res,next)=>{
    try{
        const user = await User.find()
        res.status(200).send({
            success:true,
            message:"Users fetched successfully",
            data:user 
        })
    }
    catch(error){
        next(error)
    }
}

//get a single user 

export const user = async(req,res,next)=>{
    try{
        const user = await User.findById(req.params.id).select("-password");   //exclude password field

        if(!user){
            return res.status(404).send({
                success:false,
                message:"User not found"
            })
        }
        res.status(200).send({
            success:true,
            message:"Users fetched successfully",
            data:user 
        });
}
    catch(error){
        next(error)
    }
}