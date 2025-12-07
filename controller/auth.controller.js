import mongoose from "mongoose";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const signUp = async(req,res)=>{
    const session = await mongoose.startSession();
    session.startTransaction();

    try{
        //create a new user in the database
        const {name, email, password} = req.body;

        //check if user already exists
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).send({
                success: false,
                message: "User already exists with this email"
        });
        }
        
        //if user not exist create new user
        //hash the password before saving to database
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt); //password need to encrypted

        const newUser = new User({  //this user coming from the model
            name:name,
            email:email,
            password: hashedPassword
        });
        await newUser.save();
         
        const token = jwt.sign({userId : newUser._id},process.env.jwt_SECRET, {expiresIn:process.env.JWT_EXPIRES_IN});

        await session.commitTransaction();
        session.endSession();
        res.status(201).send({
            success: true,
            message: "User created successfully",
            token: token,
            user:newUser

        })
    }
    catch(error){
        await session.abortTransaction();  //if any error occurs, abort the transaction
        session.endSession();
        console.log(error);
    }
}


export const signIn = async (req,res,next)=>{
    try{
        const {email,password} = req.body;
        //check weather a user exist or not
        const user = await User.findOne({email});
        if(!user){
            res.status(401).send({
                success:false,
                message:"user does not exist"
            })
        }
        const isPasswordValid = await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            res.status(401).send({
                success:false,
                message:"Invalid password"
            })
        }
        const token = jwt.sign({userId:user._id},process.env.jwt_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN});
        res.status(200).send({
            success:true,
            message:"User signed in successfully",
            token:token,
            user:user
        })
    }

    catch(error){
        next(error);
    }
}

export const signOut = (req,res)=>{
    
}