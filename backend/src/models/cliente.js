import {Schema, model} from "mongoose";
import { timeStamp } from "node:console";


const adminSchema = new Schema(
    {
        name:{type:String},
        email:{type:String},
        password:{type:String},
        role:{
            type:String,
            enum:["cliente", "administrador"],
            default:"cliente",
        },
        isVerified:{type:Boolean, default:false},
        loginAttempts:{type:Number, default:0},
        timeOut:{type:Date, default:null},
    },
    {
        timeStamp:true,
        strict:false,
    }
);

export default model ("admin",adminSchema);