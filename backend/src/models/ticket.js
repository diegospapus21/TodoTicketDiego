import {Schema, model} from "mongoose";
import { type } from "node:os";
import { ref } from "node:process";


const ticketSchema = new Schema(
    {
        ticketId:{type:Schema.Types.ObjectId,ref:"Tickets"},
        amount:{type:Number},
        ticketDate:{type:Date, default:Date.now},
        paymentStatus:{
            type:String,
            enum:["Pending", "Approved","Declined","Validaded","Error"],
            default:"PENDING", 
        },
        transactionId:{type:String, default:null},
    },
    {
        timeStamp:true,
        strict:false,
    }
);

export default model ("ticket",ticketSchema);