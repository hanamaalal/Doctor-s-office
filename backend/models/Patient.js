const mongoose=require("mongoose");
const patientSchema=new mongoose.Schema({
first_name:{
    type:String,
    require:true
},
last_name:{
    type:String,
    require:true
},
adresse:{
    type:String,
    require:false
},
date_of_birth:{
    type:Date,
    require:true
},
gender:{
    type:String,
    enum:["femme","homme"],
    require:true

},
phone:{
    type:String,
    require:true,
    trim:true
},
 blood_type: {
    type: String,
    enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", null]
  },
  allergies: [{ type: String }],
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }

}, { timestamps: true });
module.exports=mongoose.model("Patient",patientSchema); 