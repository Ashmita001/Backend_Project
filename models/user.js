const mongoose=require('mongoose');
mongoose.connect("mongodb+srv://ashmita:<password>@cluster0.usadivf.mongodb.net/hello");

//create one of ur own for passwrod

const userSchema=mongoose.Schema({
    name:String,
    email:String,
    image:String
})

module.exports=mongoose.model("user",userSchema);