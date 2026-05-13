const User=require("../models/User");
const bcrypt=require("bcrypt");

const getAllUsers=async(req,res)=>{
    const users=await User.find().select("-password");
    res.json(users)
};
const updateUser=async(req,res)=>{
    const {id}=req.params;
    const updates = req.body;
    if(updates.password){
        updates.password= await bcrypt.hash(updates.password,10)//2**10 fois va tourner l'algorithme
    }
const updateUser=await User.findByIdAndUpdate(id,updates,{new:true}).select("-password")//mayrj3ech el password
if(!updateUser){
    return res.status(404).json({message:"user not found"})
}
res.json({updateUser});

}
module.exports={
    getAllUsers,
    updateUser,
}