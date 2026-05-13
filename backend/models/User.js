const mongoose=require("mongoose");
const userSchema=new mongoose.Schema({
    first_name:{
        type:String,
        required:true
    },
    last_name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique: true
    },
    password:{
        type:String,
        required:true
    },
},{timestamps:true})//timestamps true automatically adds createdat and updatedat fields to a mongoose document

module.exports=mongoose.model('User',userSchema);//that will creates a mongoose model named 'User' based on the userschema and exports it so other files can use it