const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    fromAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true,"Transaction must have a source account"]
    },
    toAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[true,"Transaction must have a destination account"]
    },
    status:{
        type:String,
        enum:{
            values:["PENDING","COMPLETED","FAILED","RESOLVED"],
        },
        default:"PENDING"
    },
    amount:{
        type:Number,
        required:[true,"Transaction amount is required"],
        min:[0,"Transaction amount cannot be negative"]
    },
    idempotencyKey:{
        type:String,
        required:[true,"Idempotency key is required for transaction"],
        unique:true,
        index:true
    },
},{
    timestamps:true

    
})

const transactionModel = mongoose.model("transaction",transactionSchema);

module.exports = transactionModel;