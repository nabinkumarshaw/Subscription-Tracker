import mongoose from 'mongoose';

const userschema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,"userName is required"],
        trim: true,
        minLength:[3,"userName must be at least 3 characters"],
        maxLength:[50,"userName must be at most 50 characters"], 
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
        trim:true,
        lowercase:true,
       // match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,"Please fill a valid email address"]
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minLength:[6,"Password must be at least 6 characters"],
    }
},{timestamps:true});

const User = mongoose.model('User',userschema);

export default User;

//{name:"nabin",email:"nabin123@gmail.com",password:"123456"}