import { mongoose } from "mongoose";

const subscriptionSchema = new mongoose.Schema({
    name:{
        type:String,
        trim:true, 
    },
    price:{
        type:Number,
        required:[true,"Price is required"],        
        min:[0,"Price cannot be negative"],
    },
    currency:{
        enum:["USD","EUR","GBP","INR"],
        type:String,
        default:"USD",
    },
    frquency:{
        enum:["monthly","yearly","weekly","daily"],
        type:String,
    },
    category:{
        type:String,
        trim:true,
        enum:["entertainment","education","productivity","utility","other"],
        required:[true,"Category is required"],
    },
    paymentMethod:{
        type:String,
        trim:true,
        required:[true,"Payment method is required"],
    },
    status:{
        type:String,
        enum:["active","expired","canceled"],
        default:"active"
    },
    startDate:{
        type:Date,
        required:[true,"Start date is required"],
        validate:{
            validator:((value)=>{
                value <= new Date();
                message:"Start date cannot be in the future";
            })
        }
    },
    endDate:{
        type:Date,
        required:[true,"end date is required"],
        validate:{
            validator:((value)=>{
                return value > this.startDate;
                message:"Renewal date must be after start Date";
            })
        }
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        index:true,
    }
},{timestamps:true});


const Subscription = mongoose.model('Subscription',subscriptionSchema);

export default Subscription;