const mongoose = require('mongoose');

const volunteersSchema=new mongoose.Schema({
    id:Number,
    firstName:String,
    lastName:String,
    phone:String,
    specialization:Array
});

const volunteer=mongoose.model('volunteers',volunteersSchema)

module.exports=volunteer;
