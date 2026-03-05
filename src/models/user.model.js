const mongoose = require('mongoose');
const bcrypt = require('bcrypt');


const userSchema = mongoose.Schema({
    email:{
        type:String,
        required:[true,"Email is required for creating a user"],
        trim:true,
        lowercase:true,
        match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,"Invalid Email Address"],
        unique:[true,"Email already exists."]
    },
    name:{
        type:String,
        required:[true,"Name is required for creating a user"],
        trim:true,

    },
    password:{
        type:String,
        required:[true,"Password is required for creating a user"],
        required:[true,"Password is required for creating a user"],
        minlength:[6,"Password should be contain more than 6 characters"],
        select:false
    },
    systemUser:{
        type:Boolean,
       default:false,
       immutable:true,
       select:false
    }

},{
    timestamps:true
})

userSchema.pre("save",async function(next){
    if(!this.isModified("password")){
        return ;
    }
    const hash = await bcrypt.hash(this.password,10);
    this.password = hash;
    return ;

})

userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password,this.password);
}

const userModel = mongoose.model("User",userSchema);

module.exports = userModel;