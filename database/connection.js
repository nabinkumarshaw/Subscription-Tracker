import mongoose from 'mongoose'
import dotenv from 'dotenv';
dotenv.config();

const url= process.env.DB_URI

if(!url){
    throw new Error("DB_URI is not defined in .env file");
}

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.DB_URI);
        console.log("Connected to MongoDB successfully");
    }catch(error){
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    }           
}

export default connectDB;